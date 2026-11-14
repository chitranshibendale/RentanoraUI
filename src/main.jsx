import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import { AuthProvider } from './context/AuthContext.jsx';
import './index.css';
import { BrowserRouter } from 'react-router-dom';

const rootElement = document.getElementById('root');

const app = (
    <React.StrictMode>
        <BrowserRouter>
            <AuthProvider>
                <App />
            </AuthProvider>
        </BrowserRouter>
    </React.StrictMode>
);

// Pre-rendered pages record the path they were built for. Hydrate only when
// it matches; otherwise (e.g. CloudFront fell back to index.html for an
// unknown URL) discard the static markup and render fresh.
const currentPath = window.location.pathname.replace(/\/+$/, '') || '/';

if (rootElement.dataset.prerendered === currentPath) {
    ReactDOM.hydrateRoot(rootElement, app);
} else {
    rootElement.replaceChildren();
    ReactDOM.createRoot(rootElement).render(app);
}
