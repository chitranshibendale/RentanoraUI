import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

import {
    DYNAMIC_PAGE_SEO,
    NOT_FOUND_SEO,
    PAGE_SEO,
    SEO_ROBOTS,
    SITE_URL,
} from '../constants/pageSeo.js';
import urls from '../constants/urls.js';

function updateMeta(name, content) {
    let element = document.head.querySelector(`meta[name="${name}"]`);

    if (!element) {
        element = document.createElement('meta');
        element.setAttribute('name', name);
        document.head.appendChild(element);
    }

    element.setAttribute('content', content);
}

function updateCanonical(href) {
    const existing = Array.from(
        document.head.querySelectorAll('link[rel="canonical"]'),
    );

    if (!href) {
        existing.forEach(element => element.remove());
        return;
    }

    const element = existing.shift() ?? document.createElement('link');

    element.setAttribute('rel', 'canonical');
    element.setAttribute('href', href);

    if (!element.isConnected) {
        document.head.appendChild(element);
    }

    existing.forEach(duplicate => duplicate.remove());
}

export default function Seo() {
    const { pathname } = useLocation();

    useEffect(() => {
        const pagePath = pathname.replace(/\/+$/, '') || urls.home;
        const page = PAGE_SEO[pagePath]
            ?? DYNAMIC_PAGE_SEO.find(entry => pagePath.startsWith(entry.prefix))?.seo
            ?? NOT_FOUND_SEO;

        document.title = page.title;

        updateMeta('description', page.description);
        updateMeta(
            'robots',
            page.indexable ? SEO_ROBOTS.INDEX : SEO_ROBOTS.NO_INDEX,
        );

        updateCanonical(
            page.indexable ? new URL(pagePath, SITE_URL).href : null,
        );
    }, [pathname]);

    return null;
}