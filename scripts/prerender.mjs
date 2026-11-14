// Build-time pre-rendering (static site generation) for the public pages.
//
// Runs after `vite build` (client) and `vite build --ssr` (server bundle).
// For every route in PAGE_SEO it renders the React tree to HTML and writes a
// finished page with its own title, description, canonical, robots, Open
// Graph / Twitter tags and JSON-LD, so crawlers and link previews see the
// full content without running JavaScript. Also writes sitemap.xml.
//
// Output: dist/index.html (home) and dist/<route>.html for the rest. The
// deploy workflow uploads each <route>.html to the extensionless S3 key
// (e.g. "about") with Content-Type text/html so https://rentanora.com/about
// is served directly.

import { readFile, writeFile, rm } from 'node:fs/promises';
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const distDir = path.join(root, 'dist');
const ssrDir = path.join(root, 'dist-ssr');

const { render, PAGE_SEO, SITE_URL, urls, userDisplayStrings } = await import(
    pathToFileURL(path.join(ssrDir, 'entry-server.js')).href
);

const SITE_NAME = 'Rentanora';
const OG_IMAGE = new URL('/og-image.jpg', SITE_URL).href;
const LOGO = new URL('/logo-512.png', SITE_URL).href;

// Routes that only redirect on the client; nothing useful to pre-render.
const SKIP_ROUTES = new Set([urls.signUp]);

const template = await readFile(path.join(distDir, 'index.html'), 'utf8');

const escapeHtml = value =>
    String(value)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');

const jsonLd = data =>
    `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`;

function structuredData(route, canonical) {
    const blocks = [];

    if (route === urls.home) {
        blocks.push({
            '@context': 'https://schema.org',
            '@graph': [
                {
                    '@type': 'Organization',
                    '@id': `${SITE_URL}#organization`,
                    name: SITE_NAME,
                    url: SITE_URL,
                    logo: LOGO,
                    sameAs: [urls.instagram, urls.linkedin, urls.youtube],
                },
                {
                    '@type': 'WebSite',
                    '@id': `${SITE_URL}#website`,
                    name: SITE_NAME,
                    alternateName: 'Renta Nora',
                    url: SITE_URL,
                    publisher: { '@id': `${SITE_URL}#organization` },
                    inLanguage: 'en-IN',
                },
            ],
        });
    }

    if (route === urls.help) {
        blocks.push({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            url: canonical,
            mainEntity: userDisplayStrings.help.items.map(item => ({
                '@type': 'Question',
                name: item.question,
                acceptedAnswer: { '@type': 'Answer', text: item.answer },
            })),
        });
    }

    if (route !== urls.home && canonical) {
        blocks.push({
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
                {
                    '@type': 'ListItem',
                    position: 2,
                    name: PAGE_SEO[route].title.split('|')[0].trim(),
                    item: canonical,
                },
            ],
        });
    }

    return blocks.map(jsonLd);
}

function headFor(route, page) {
    const url = new URL(route, SITE_URL).href;
    const canonical = page.indexable ? url : null;

    const tags = [
        `<title>${escapeHtml(page.title)}</title>`,
        `<meta name="description" content="${escapeHtml(page.description)}" />`,
        `<meta name="robots" content="${page.indexable ? 'index, follow, max-image-preview:large' : 'noindex, follow'}" />`,
        canonical && `<link rel="canonical" href="${canonical}" />`,
        `<meta property="og:type" content="website" />`,
        `<meta property="og:site_name" content="${SITE_NAME}" />`,
        `<meta property="og:locale" content="en_IN" />`,
        `<meta property="og:title" content="${escapeHtml(page.title)}" />`,
        `<meta property="og:description" content="${escapeHtml(page.description)}" />`,
        `<meta property="og:url" content="${url}" />`,
        `<meta property="og:image" content="${OG_IMAGE}" />`,
        `<meta property="og:image:width" content="1200" />`,
        `<meta property="og:image:height" content="630" />`,
        `<meta property="og:image:alt" content="Rentanora — affordable rentals for everyday living" />`,
        `<meta name="twitter:card" content="summary_large_image" />`,
        `<meta name="twitter:title" content="${escapeHtml(page.title)}" />`,
        `<meta name="twitter:description" content="${escapeHtml(page.description)}" />`,
        `<meta name="twitter:image" content="${OG_IMAGE}" />`,
        ...structuredData(route, canonical),
    ];

    return tags.filter(Boolean).join('\n    ');
}

const SEO_HEAD = /<!--seo-head-->[\s\S]*?<!--\/seo-head-->/;
const APP_HTML = '<div id="root"><!--app-html--></div>';

if (!SEO_HEAD.test(template) || !template.includes(APP_HTML)) {
    throw new Error('dist/index.html is missing the <!--seo-head--> or <!--app-html--> markers');
}

const written = [];

for (const [route, page] of Object.entries(PAGE_SEO)) {
    if (SKIP_ROUTES.has(route)) continue;

    const appHtml = render(route);
    const html = template
        .replace(SEO_HEAD, headFor(route, page))
        .replace(
            APP_HTML,
            `<div id="root" data-prerendered="${route}">${appHtml}</div>`,
        );

    const file = route === urls.home ? 'index.html' : `${route.slice(1)}.html`;
    await writeFile(path.join(distDir, file), html);
    written.push(`${file} (${page.indexable ? 'index' : 'noindex'})`);
}

const sitemapUrls = Object.entries(PAGE_SEO)
    .filter(([route, page]) => page.indexable && !SKIP_ROUTES.has(route))
    .map(([route]) => `  <url>\n    <loc>${new URL(route, SITE_URL).href}</loc>\n  </url>`)
    .join('\n');

await writeFile(
    path.join(distDir, 'sitemap.xml'),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapUrls}\n</urlset>\n`,
);

await rm(ssrDir, { recursive: true, force: true });

console.log(`Pre-rendered ${written.length} pages:\n  ${written.join('\n  ')}\nWrote sitemap.xml`);
