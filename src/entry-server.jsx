/* oxlint-disable react/only-export-components -- build-time SSR entry, never hot-reloaded */
import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';

import App from './App.jsx';
import { AuthProvider } from './context/AuthContext.jsx';

export { PAGE_SEO, SITE_URL } from './constants/pageSeo.js';
export { default as urls } from './constants/urls.js';
export { default as userDisplayStrings } from './constants/userDisplayStrings.jsx';

// Used only at build time by scripts/prerender.mjs to turn each public
// route into finished HTML. Must render the same tree as src/main.jsx.
export function render(url) {
    return renderToString(
        <StrictMode>
            <StaticRouter location={url}>
                <AuthProvider>
                    <App />
                </AuthProvider>
            </StaticRouter>
        </StrictMode>,
    );
}
