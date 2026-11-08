import { useState } from 'react';

import logo from '../assets/rentanoraLogo.png';
import userDisplayStrings from '../constants/userDisplayStrings.jsx';
import urls from '../constants/urls.js';
import '../styles/Header.css';
import { useAuth } from '../context/AuthContext.jsx';

export default function Header() {
    const text = userDisplayStrings.header;
    const { user, isLoading, logout } = useAuth();
    const [isSigningOut, setIsSigningOut] = useState(false);
    const [logoutError, setLogoutError] = useState(false);

    async function handleLogout() {
        if (isSigningOut) return;

        setIsSigningOut(true);
        setLogoutError(false);

        try {
            await logout();
            window.location.hash = urls.home;
        } catch {
            setLogoutError(true);
        } finally {
            setIsSigningOut(false);
        }
    }

    return (
        <header className="site-header">
            <a className="brand" href={urls.home}>
                <img
                    className="brand-logo"
                    src={logo}
                    alt={userDisplayStrings.brand.name}
                />
            </a>

            <nav className="header-navigation" aria-label={text.navigationLabel}>
                <a className="header-link" href={urls.home}>
                    {text.home}
                </a>

                <a className="header-link" href={urls.about}>
                    {text.about}
                </a>

                <a className="header-link" href={urls.howItWorks}>
                    {text.howItWorks}
                </a>
            </nav>

            <div className="header-auth">
                {isLoading ? (
                    <span className="header-auth-status" role="status">
                        {text.checkingSession}
                    </span>
                ) : user ? (
                    <button
                        className="sign-in-button"
                        type="button"
                        onClick={handleLogout}
                        disabled={isSigningOut}
                    >
                        {isSigningOut ? text.signingOut : text.signOut}
                    </button>
                ) : (
                    <a className="sign-in-button" href={urls.signIn}>
                        {text.signIn}
                    </a>
                )}

                {logoutError && (
                    <p className="header-auth-error" role="alert">
                        {text.signOutError}
                    </p>
                )}
            </div>
        </header>
    );
}