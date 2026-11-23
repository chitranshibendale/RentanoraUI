import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';

import MarketplaceIcon from '../MarketplaceIcon.jsx';
import userDisplayStrings from '../../constants/userDisplayStrings.jsx';
import urls from '../../constants/urls.js';
import { fullName, initials } from '../../utils/userName.js';

const PANEL_ID = 'account-panel';

const panelLinkClass = `
    flex items-center gap-3 rounded-xl px-3 py-3 font-sans text-base
    font-semibold text-[#570b24] no-underline hover:bg-[#f2e8da]
`;

function Avatar({ user, className = '' }) {
    return (
        <span
            aria-hidden="true"
            className={`
                flex shrink-0 items-center justify-center rounded-full
                bg-[#570b24] font-sans font-semibold text-white ${className}
            `}
        >
            {initials(user)}
        </span>
    );
}

export default function AccountMenu({ user, onSignOut, isSigningOut }) {
    const text = userDisplayStrings.account;
    const headerText = userDisplayStrings.header;
    const [isOpen, setIsOpen] = useState(false);
    const closeButtonRef = useRef(null);

    useEffect(() => {
        if (!isOpen) {
            return undefined;
        }

        const returnFocusTo = document.activeElement;
        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        closeButtonRef.current?.focus();

        function handleKeyDown(event) {
            if (event.key === 'Escape') {
                setIsOpen(false);
            }
        }

        document.addEventListener('keydown', handleKeyDown);

        return () => {
            document.body.style.overflow = previousOverflow;
            document.removeEventListener('keydown', handleKeyDown);
            returnFocusTo?.focus?.();
        };
    }, [isOpen]);

    const name = fullName(user);
    const details = [
        { label: text.fullName, value: name },
        { label: text.email, value: user.email },
        { label: text.phone, value: user.phone },
        { label: text.city, value: user.city },
        { label: text.state, value: user.state },
        { label: text.country, value: user.country },
        { label: text.pincode, value: user.pincode },
    ];

    function close() {
        setIsOpen(false);
    }

    return (
        <>
            <button
                type="button"
                aria-label={text.openMenu}
                aria-expanded={isOpen}
                aria-controls={PANEL_ID}
                onClick={() => setIsOpen(true)}
                className="
                    inline-flex cursor-pointer items-center justify-center
                    rounded-full border-0 bg-transparent p-0
                    focus-visible:outline-2 focus-visible:outline-offset-2
                    focus-visible:outline-[#570b24]
                "
            >
                <Avatar user={user} className="hidden h-11 w-11 text-base sm:flex" />

                <span
                    className="
                        flex h-11 w-11 items-center justify-center rounded-xl
                        border border-solid border-[#570b24] text-[#570b24] sm:hidden
                    "
                >
                    <MarketplaceIcon name="menu" className="h-6 w-6" />
                </span>
            </button>

            {isOpen && (
                <div className="fixed inset-0 z-50 flex justify-end">
                    <div
                        aria-hidden="true"
                        onClick={close}
                        className="absolute inset-0 bg-[#30251f]/40"
                    />

                    <aside
                        id={PANEL_ID}
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="account-panel-title"
                        className="
                            relative flex h-full w-[min(88vw,380px)] flex-col gap-6
                            overflow-y-auto bg-[#fbf6f1] p-6 shadow-2xl
                        "
                    >
                        <div className="flex items-start justify-between gap-3">
                            <div className="flex min-w-0 items-center gap-3">
                                <Avatar user={user} className="h-14 w-14 text-xl" />
                                <div className="min-w-0">
                                    <h2
                                        id="account-panel-title"
                                        className="m-0 truncate font-sans text-lg font-semibold text-[#30251f]"
                                    >
                                        {name || text.title}
                                    </h2>
                                    <p className="m-0 truncate font-sans text-sm text-[#62554d]">
                                        {user.email}
                                    </p>
                                </div>
                            </div>

                            <button
                                ref={closeButtonRef}
                                type="button"
                                aria-label={text.closeMenu}
                                onClick={close}
                                className="
                                    inline-flex cursor-pointer items-center justify-center
                                    rounded-lg border-0 bg-transparent p-1 text-[#570b24]
                                    hover:bg-[#f2e8da]
                                "
                            >
                                <MarketplaceIcon name="close" className="h-6 w-6" />
                            </button>
                        </div>

                        <section aria-labelledby="account-details-title">
                            <h3
                                id="account-details-title"
                                className="m-0 mb-3 font-sans text-sm font-semibold uppercase tracking-wide text-[#85520e]"
                            >
                                {text.detailsTitle}
                            </h3>

                            <dl className="m-0 grid gap-3 rounded-2xl border border-solid border-[#ecdcd2] bg-[#fffaf6] p-4 font-sans">
                                {details.map(detail => (
                                    <div key={detail.label} className="grid gap-0.5">
                                        <dt className="text-xs text-[#75675c]">{detail.label}</dt>
                                        <dd className="m-0 break-words text-sm font-semibold text-[#30251f]">
                                            {detail.value?.trim() ? detail.value : text.notProvided}
                                        </dd>
                                    </div>
                                ))}
                            </dl>
                        </section>

                        <nav className="grid gap-1">
                            <Link to={urls.myListings} onClick={close} className={panelLinkClass}>
                                <MarketplaceIcon name="package" className="h-5 w-5" />
                                {headerText.myListings}
                            </Link>
                            <Link to={urls.listItem} onClick={close} className={panelLinkClass}>
                                <MarketplaceIcon name="plus" className="h-5 w-5" />
                                {headerText.listItem}
                            </Link>
                        </nav>

                        <button
                            type="button"
                            onClick={() => {
                                close();
                                onSignOut();
                            }}
                            disabled={isSigningOut}
                            className="
                                mt-auto inline-flex cursor-pointer items-center justify-center
                                rounded-xl border border-solid border-[#570b24] bg-transparent
                                px-4 py-3 font-sans text-sm font-semibold text-[#570b24]
                                hover:bg-[#f2e8da] disabled:cursor-wait disabled:opacity-60
                            "
                        >
                            {isSigningOut ? headerText.signingOut : headerText.signOut}
                        </button>
                    </aside>
                </div>
            )}
        </>
    );
}
