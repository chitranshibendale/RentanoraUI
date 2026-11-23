import { useState } from 'react';
import {
    Link,
    NavLink,
    useNavigate,
} from 'react-router-dom';

import logo from '../assets/rentanoraLogo.webp';
import userDisplayStrings from '../constants/userDisplayStrings.jsx';
import urls from '../constants/urls.js';
import { useAuth } from '../context/AuthContext.jsx';
import MarketplaceIcon from './MarketplaceIcon.jsx';
import AccountMenu from './account/AccountMenu.jsx';

export default function Header() {
    const navigate = useNavigate();
    const text = userDisplayStrings.header;
    const {user, isLoading, logout} = useAuth();

    const [isSigningOut, setIsSigningOut] = useState(false);
    const [logoutError, setLogoutError] = useState(false);

    async function handleLogout() {
        if (isSigningOut) return;

        setIsSigningOut(true);
        setLogoutError(false);

        try {
            await logout();
            navigate(urls.home, {replace: true});
        } catch {
            setLogoutError(true);
        } finally {
            setIsSigningOut(false);
        }
    }

    const navigation = [
        {to: urls.home, label: text.home},
        {to: urls.about, label: text.about},
        {to: urls.howItWorks, label: text.howItWorks},
        {to: urls.earn, label: text.earn},
        {to: urls.influencerProgram, label: text.influencerProgram},
    ];

    const authClass = `
        cursor-pointer items-center justify-center
        rounded-xl border border-solid border-[#570b24]
        bg-transparent px-4 py-2.5
        font-sans text-sm font-semibold text-[#570b24]
        no-underline hover:bg-[#f2e8da]
        disabled:cursor-wait disabled:opacity-60
    `;

    return (
        <header
            className="
                border-0 border-b border-solid
                border-[#e3d5c4] bg-[var(--color-header-footer)]
            "
        >
            <div
                className="
                    mx-auto flex max-w-[1440px]
                    flex-wrap items-center justify-between
                    gap-4 px-5 py-4 sm:px-8
                    lg:flex-nowrap lg:px-12
                "
            >
                <Link
                    to={urls.home}
                    className="inline-flex shrink-0 items-center"
                >
                    <img
                        src={logo}
                        alt={userDisplayStrings.brand.name}
                        width="210"
                        height="70"
                        className="
                            block h-auto w-[150px]
                            object-contain sm:w-[200px]
                        "
                    />
                </Link>

                <nav
                    aria-label={text.navigationLabel}
                    className="
                        order-3 flex w-full flex-wrap
                        justify-center gap-6 font-sans
                        lg:order-0 lg:w-auto
                    "
                >
                    {navigation.map(item => (
                        <NavLink
                            key={item.to}
                            to={item.to}
                            end
                            className={({isActive}) => `
                                border-0 border-b-2 border-solid
                                px-0 py-2 text-sm no-underline
                                transition-colors
                                ${
                                isActive
                                    ? 'border-[#570b24] font-semibold text-[#570b24]'
                                    : 'border-transparent text-[#30251f] hover:text-[#570b24]'
                            }
                            `}
                        >
                            {item.label}
                        </NavLink>
                    ))}
                </nav>

                <div
                    className="
                        flex flex-wrap items-center
                        justify-end gap-3
                    "
                >
                    {isLoading ? (
                        <span
                            role="status"
                            className="font-sans text-sm text-[#62554d]"
                        >
                            {text.checkingSession}
                        </span>
                    ) : user && (
                        <Link
                            to={urls.myListings}
                            className={`${authClass} hidden sm:inline-flex`}
                        >
                            {text.myListings}
                        </Link>
                    )}

                    <Link
                        to={urls.listItem}
                        className={`${authClass} gap-2 ${user ? 'hidden sm:inline-flex' : 'inline-flex'}`}
                    >
                        <MarketplaceIcon
                            name="plus"
                            className="h-4 w-4"
                        />

                        {text.listItem}
                    </Link>

                    {!isLoading && user && (
                        <button
                            type="button"
                            onClick={handleLogout}
                            disabled={isSigningOut}
                            className={`${authClass} hidden sm:inline-flex`}
                        >
                            {
                                isSigningOut
                                    ? text.signingOut
                                    : text.signOut
                            }
                        </button>
                    )}

                    {!isLoading && user && (
                        <AccountMenu
                            user={user}
                            onSignOut={handleLogout}
                            isSigningOut={isSigningOut}
                        />
                    )}

                    {!isLoading && !user && (
                        <Link
                            to={urls.signIn}
                            className={`${authClass} inline-flex`}
                        >
                            {text.signIn}
                        </Link>
                    )}

                    {logoutError && (
                        <p
                            role="alert"
                            className="
                                m-0 w-full text-right
                                font-sans text-sm text-[#842d25]
                            "
                        >
                            {text.signOutError}
                        </p>
                    )}
                </div>
            </div>
        </header>
    );
}