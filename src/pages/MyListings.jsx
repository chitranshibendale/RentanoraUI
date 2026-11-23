import { useEffect, useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';

import MarketplaceIcon from '../components/MarketplaceIcon.jsx';
import SellerListingCard from '../components/myListings/SellerListingCard.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { getMyListings } from '../services/listingService.js';
import { HTTP_STATUS } from '../constants/apiConstants.js';
import urls from '../constants/urls.js';
import userDisplayStrings from '../constants/userDisplayStrings.jsx';

const LOAD_STATE = Object.freeze({
    LOADING: 'loading',
    LOADED: 'loaded',
    FAILED: 'failed',
});

const outlineButtonClass = `
    inline-flex items-center justify-center gap-2 rounded-xl
    border border-solid border-[#570b24] bg-transparent px-4 py-3
    font-sans text-sm font-semibold text-[#570b24]
    hover:bg-[#f2e8da] cursor-pointer
`;

const primaryButtonClass = `
    inline-flex items-center justify-center gap-2 rounded-xl border-0
    bg-[#570b24] px-4 py-3 font-sans text-sm font-semibold text-white
    no-underline hover:bg-[#760f32] cursor-pointer
`;

export default function MyListings() {
    const text = userDisplayStrings.myListings;
    const navigate = useNavigate();
    const { user, isLoading } = useAuth();

    const [loadState, setLoadState] = useState(LOAD_STATE.LOADING);
    const [listings, setListings] = useState([]);
    const [reloadCount, setReloadCount] = useState(0);
    const [showEarnings, setShowEarnings] = useState(false);

    useEffect(() => {
        if (!user) {
            return undefined;
        }

        let active = true;

        getMyListings()
            .then(result => {
                if (active) {
                    setListings(result);
                    setLoadState(LOAD_STATE.LOADED);
                }
            })
            .catch(error => {
                if (!active) {
                    return;
                }

                if (error.status === HTTP_STATUS.UNAUTHORIZED) {
                    navigate(urls.signIn, { state: { from: urls.myListings } });
                    return;
                }

                setLoadState(LOAD_STATE.FAILED);
            });

        return () => {
            active = false;
        };
    }, [user, reloadCount, navigate]);

    function retry() {
        setLoadState(LOAD_STATE.LOADING);
        setReloadCount(count => count + 1);
    }

    if (!isLoading && !user) {
        return <Navigate to={urls.signIn} replace state={{ from: urls.myListings }} />;
    }

    return (
        <article className="bg-[#fbf6f1] pb-16 text-[#30251f]">
            <div className="mx-auto grid max-w-[900px] gap-6 px-5 pt-10 sm:px-8">
                <div className="flex flex-wrap items-end justify-between gap-4">
                    <div>
                        <h1 className="m-0 font-sans text-3xl font-semibold text-[#570b24]">
                            {text.title}
                        </h1>
                        <p className="mt-2 mb-0 font-sans text-base text-[#45301f]">
                            {text.description}
                        </p>
                    </div>

                    <div className="flex flex-wrap gap-3">
                        <button
                            type="button"
                            aria-expanded={showEarnings}
                            aria-controls="how-you-earn"
                            onClick={() => setShowEarnings(current => !current)}
                            className={outlineButtonClass}
                        >
                            <MarketplaceIcon name="info" className="h-4 w-4" />
                            {text.earningsToggle}
                        </button>

                        <Link to={urls.listItem} className={primaryButtonClass}>
                            <MarketplaceIcon name="plus" className="h-4 w-4" />
                            {text.listAnother}
                        </Link>
                    </div>
                </div>

                {showEarnings && (
                    <section
                        id="how-you-earn"
                        aria-labelledby="how-you-earn-title"
                        className="rounded-2xl border border-solid border-[#e3d5c4] bg-[#f3e6dc] p-5 font-sans"
                    >
                        <h2 id="how-you-earn-title" className="m-0 text-lg font-semibold text-[#570b24]">
                            {text.earningsTitle}
                        </h2>

                        <ul className="mt-4 mb-0 grid list-none gap-3 p-0 sm:grid-cols-3">
                            {text.earningsSteps.map(step => (
                                <li key={step.value + step.label} className="rounded-xl bg-[#fffaf6] p-4">
                                    <p className="m-0 text-2xl font-semibold text-[#570b24]">{step.value}</p>
                                    <p className="mt-1 mb-0 text-sm leading-relaxed text-[#45301f]">{step.label}</p>
                                </li>
                            ))}
                        </ul>

                        <p className="mt-4 mb-0 text-sm text-[#62554d]">{text.earningsExample}</p>
                    </section>
                )}

                {loadState === LOAD_STATE.LOADING && (
                    <p role="status" className="m-0 font-sans text-sm text-[#62554d]">
                        {text.loading}
                    </p>
                )}

                {loadState === LOAD_STATE.FAILED && (
                    <div
                        role="alert"
                        className="
                            flex flex-wrap items-center justify-between gap-3
                            rounded-xl border border-solid border-[#e7cfc8]
                            bg-[#fbeceb] px-4 py-3 font-sans text-sm text-[#9c3029]
                        "
                    >
                        {text.loadFailed}
                        <button type="button" onClick={retry} className={primaryButtonClass}>
                            {text.retry}
                        </button>
                    </div>
                )}

                {loadState === LOAD_STATE.LOADED && listings.length === 0 && (
                    <section
                        className="
                            grid justify-items-center gap-3 rounded-2xl border
                            border-dashed border-[#d9c9bb] bg-[#fffaf6] px-6 py-12
                            text-center
                        "
                    >
                        <MarketplaceIcon name="package" className="h-10 w-10 text-[#b0574a]" />
                        <h2 className="m-0 font-sans text-xl font-semibold">{text.emptyTitle}</h2>
                        <p className="m-0 font-sans text-sm text-[#45301f]">{text.emptyDescription}</p>
                    </section>
                )}

                {loadState === LOAD_STATE.LOADED && listings.length > 0 && (
                    <ul className="m-0 grid list-none gap-3 p-0">
                        {listings.map(listing => (
                            <SellerListingCard key={listing.listingId} listing={listing} />
                        ))}
                    </ul>
                )}
            </div>
        </article>
    );
}
