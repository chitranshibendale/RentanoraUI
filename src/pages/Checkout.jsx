import { useEffect, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';

import MarketplaceIcon from '../components/MarketplaceIcon.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { listingThumbnailUrl } from '../constants/apiConstants.js';
import { LISTING_TYPES } from '../constants/listItemOptions.js';
import userDisplayStrings from '../constants/userDisplayStrings.jsx';
import urls, { checkoutUrl, listingDetailsUrl } from '../constants/urls.js';
import { getListing } from '../services/listingService.js';
import formatCurrency from '../utils/formatCurrency.js';

const LOAD_STATE = Object.freeze({
    LOADING: 'loading',
    LOADED: 'loaded',
    NOT_FOUND: 'notFound',
    FAILED: 'failed',
});

export default function Checkout() {
    const text = userDisplayStrings.checkout;
    const detailsText = userDisplayStrings.listingDetails;
    const { listingId } = useParams();
    const { user, isLoading } = useAuth();
    const [result, setResult] = useState({ listingId: null, state: LOAD_STATE.LOADING, listing: null });

    useEffect(() => {
        if (!user) {
            return undefined;
        }

        let active = true;

        getListing(listingId)
            .then(listing => {
                if (active) {
                    setResult({
                        listingId,
                        state: listing ? LOAD_STATE.LOADED : LOAD_STATE.NOT_FOUND,
                        listing,
                    });
                }
            })
            .catch(() => {
                if (active) {
                    setResult({ listingId, state: LOAD_STATE.FAILED, listing: null });
                }
            });

        return () => {
            active = false;
        };
    }, [user, listingId]);

    if (!isLoading && !user) {
        return <Navigate to={urls.signIn} replace state={{ from: checkoutUrl(listingId) }} />;
    }

    const loadState = result.listingId === listingId ? result.state : LOAD_STATE.LOADING;
    const listing = result.listingId === listingId ? result.listing : null;
    const isRent = listing?.listingType === LISTING_TYPES.RENT;

    return (
        <article className="bg-[#fbf6f1] pb-16 text-[#30251f]">
            <div className="mx-auto grid max-w-[720px] gap-6 px-5 pt-8 sm:px-8">
                <Link
                    to={listingDetailsUrl(listingId)}
                    className="
                        inline-flex items-center gap-2 font-sans text-sm
                        text-[#570b24] underline underline-offset-4
                    "
                >
                    <MarketplaceIcon name="arrowLeft" className="h-4 w-4" />
                    {text.back}
                </Link>

                <h1 className="m-0 font-sans text-3xl font-semibold text-[#570b24]">{text.title}</h1>

                {loadState === LOAD_STATE.LOADING && (
                    <p role="status" className="m-0 font-sans text-sm text-[#62554d]">{text.loading}</p>
                )}

                {(loadState === LOAD_STATE.NOT_FOUND || loadState === LOAD_STATE.FAILED) && (
                    <p role="alert" className="m-0 font-sans text-[#62554d]">
                        {loadState === LOAD_STATE.NOT_FOUND ? detailsText.notFoundTitle : detailsText.loadFailed}
                    </p>
                )}

                {loadState === LOAD_STATE.LOADED && (
                    <>
                        <section
                            className="
                                rounded-2xl border border-solid border-[#ecdcd2]
                                bg-[#fffaf6] p-4 sm:p-5
                            "
                        >
                            <h2 className="mt-0 mb-4 font-sans text-base font-semibold">{text.summary}</h2>

                            <div className="flex gap-4">
                                <div className="h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-[#f6ede6]">
                                    {listing.imageIds[0] && (
                                        <img
                                            src={listingThumbnailUrl(listing.imageIds[0])}
                                            alt=""
                                            className="h-full w-full object-cover"
                                        />
                                    )}
                                </div>

                                <div className="min-w-0 font-sans">
                                    <p className="m-0 truncate text-lg font-semibold">{listing.title}</p>
                                    <p className="mt-1 mb-0 text-sm text-[#62554d]">
                                        {isRent ? text.rental : text.purchase}
                                    </p>
                                </div>
                            </div>

                            <div
                                className="
                                    mt-4 flex justify-between border-0 border-t border-solid
                                    border-[#ecdcd2] pt-4 font-sans
                                "
                            >
                                <span className="text-[#62554d]">{text.total}</span>
                                <span className="font-semibold">
                                    {formatCurrency(listing.pricing.price)}
                                    {isRent && ` ${detailsText.perDay}`}
                                </span>
                            </div>
                        </section>

                        <section
                            role="status"
                            className="
                                rounded-2xl border border-solid border-[#e3d5c4]
                                bg-[#f3e6dc] p-5 font-sans text-[#45301f]
                            "
                        >
                            <h2 className="m-0 text-base font-semibold">{text.comingSoonTitle}</h2>
                            <p className="mt-2 mb-0 text-sm leading-relaxed">{text.comingSoonDescription}</p>
                        </section>
                    </>
                )}
            </div>
        </article>
    );
}
