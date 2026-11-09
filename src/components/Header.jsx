import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

import logo from '../assets/rentanoraLogo.png';
import userDisplayStrings from '../constants/userDisplayStrings.jsx';
import urls from '../constants/urls.js';
import '../styles/Header.css';
import { useAuth } from '../context/AuthContext.jsx';

export default function Header() {
    const navigate = useNavigate();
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
            navigate(urls.home, { replace: true });
        } catch {
            setLogoutError(true);
        } finally {
            setIsSigningOut(false);
        }
    }

    return (
        <header className="site-header">
            <Link className="brand" to={urls.home}>
                <img
                    className="brand-logo"
                    src={logo}
                    alt={userDisplayStrings.brand.name}
                />
            </Link>

            <nav
                className="header-navigation"
                aria-label={text.navigationLabel}
            >
                <Link className="header-link" to={urls.home}>
                    {text.home}
                </Link>

                <Link className="header-link" to={urls.about}>
                    {text.about}
                </Link>

                <Link className="header-link" to={urls.howItWorks}>
                    {text.howItWorks}
                </Link>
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
                    <Link className="sign-in-button" to={urls.signIn}>
                        {text.signIn}
                    </Link>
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