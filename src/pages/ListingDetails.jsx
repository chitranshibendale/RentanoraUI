import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';

import DetailRows from '../components/listingDetails/DetailRows.jsx';
import PhotoGallery from '../components/listingDetails/PhotoGallery.jsx';
import MarketplaceIcon from '../components/MarketplaceIcon.jsx';
import { categoryUrl } from '../data/rentalCatalog.js';
import { LISTING_TYPES } from '../constants/listItemOptions.js';
import userDisplayStrings from '../constants/userDisplayStrings.jsx';
import urls, { checkoutUrl } from '../constants/urls.js';
import { getListing } from '../services/listingService.js';
import formatCurrency from '../utils/formatCurrency.js';
import { clothingDetailLabel, clothingSizeLabel, usageLabel } from '../utils/listingLabels.js';
import { securityDeposit } from '../utils/pricing.js';

const LOAD_STATE = Object.freeze({
    LOADING: 'loading',
    LOADED: 'loaded',
    NOT_FOUND: 'notFound',
    FAILED: 'failed',
});

const BROWSE_CATEGORY_IDS = Object.freeze({
    CLOTHING: 'clothing',
});

const primaryButtonClass = `
    inline-flex w-full items-center justify-center gap-2 rounded-2xl border-0
    bg-[#6e1a1a] px-6 py-4 font-sans text-lg font-semibold text-white
    no-underline transition-colors hover:bg-[#570b24]
`;

function itemRows(text, details) {
    return [
        { label: text.collection, value: clothingDetailLabel('collection', details.collection) },
        { label: text.outfitCategory, value: clothingDetailLabel('outfitCategory', details.outfitCategory) },
        { label: text.outfitType, value: clothingDetailLabel('outfitType', details.outfitType) },
        { label: text.size, value: clothingSizeLabel(details) },
    ].filter(row => row.value);
}

function usageRows(text, usage) {
    return [
        { label: text.purchasedAgo, value: usageLabel('purchasedAgo', usage.purchasedAgo) },
        { label: text.timesUsed, value: usageLabel('timesUsed', usage.timesUsed) },
        { label: text.condition, value: usageLabel('condition', usage.condition) },
    ].filter(row => row.value);
}

export default function ListingDetails() {
    const text = userDisplayStrings.listingDetails;
    const { listingId } = useParams();
    const [result, setResult] = useState({ listingId: null, state: LOAD_STATE.LOADING, listing: null });

    useEffect(() => {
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
    }, [listingId]);

    const loadState = result.listingId === listingId ? result.state : LOAD_STATE.LOADING;
    const listing = result.listingId === listingId ? result.listing : null;

    useEffect(() => {
        if (listing) {
            document.title = `${listing.title} | Rentanora`;
        }
    }, [listing]);

    const backUrl = categoryUrl(BROWSE_CATEGORY_IDS[listing?.category] ?? BROWSE_CATEGORY_IDS.CLOTHING);

    return (
        <article className="bg-[#fbf6f1] pb-16 text-[#30251f]">
            <div className="mx-auto max-w-[1200px] px-5 pt-8 sm:px-8">
                <Link
                    to={backUrl}
                    className="
                        inline-flex items-center gap-2 font-sans text-sm
                        text-[#570b24] underline underline-offset-4
                    "
                >
                    <MarketplaceIcon name="arrowLeft" className="h-4 w-4" />
                    {text.backToCategory}
                </Link>

                {loadState === LOAD_STATE.LOADING && (
                    <p role="status" className="mt-8 font-sans text-sm text-[#62554d]">
                        {text.loading}
                    </p>
                )}

                {(loadState === LOAD_STATE.NOT_FOUND || loadState === LOAD_STATE.FAILED) && (
                    <section
                        className="
                            mt-8 rounded-2xl border border-solid border-[#e3d5c4]
                            bg-[#fffaf3] px-6 py-14 text-center
                        "
                    >
                        <h1 className="m-0 text-2xl text-[#570b24]">
                            {loadState === LOAD_STATE.NOT_FOUND ? text.notFoundTitle : text.loadFailed}
                        </h1>
                        {loadState === LOAD_STATE.NOT_FOUND && (
                            <p className="mx-auto mt-3 mb-6 max-w-xl font-sans text-[#62554d]">
                                {text.notFoundDescription}
                            </p>
                        )}
                        <Link
                            to={urls.browse}
                            className="
                                mt-4 inline-flex rounded-xl bg-[#570b24] px-6 py-3
                                font-sans font-semibold text-white no-underline
                            "
                        >
                            {text.browseMore}
                        </Link>
                    </section>
                )}

                {loadState === LOAD_STATE.LOADED && (
                    <div className="mt-6 grid gap-8 lg:grid-cols-[1.05fr_1fr] lg:gap-12">
                        <PhotoGallery
                            key={listing.listingId}
                            title={listing.title}
                            imageIds={listing.imageIds}
                        />

                        <div className="grid content-start gap-6">
                            <div>
                                <div className="mb-3 flex flex-wrap gap-2 font-sans text-xs font-semibold">
                                    <span className="rounded-full bg-[#e8f1dc] px-3 py-1 text-[#356319]">
                                        {listing.listingType === LISTING_TYPES.RENT ? text.forRent : text.forSale}
                                    </span>
                                    <span className="rounded-full bg-[#f3e6dc] px-3 py-1 text-[#45301f]">
                                        {text.categories[listing.category] ?? listing.category}
                                    </span>
                                </div>

                                <h1 className="m-0 text-[clamp(1.8rem,3vw,2.6rem)] leading-tight text-[#570b24]">
                                    {listing.title}
                                </h1>

                                {listing.brand && (
                                    <p className="mt-2 mb-0 font-sans text-sm text-[#62554d]">
                                        {text.byBrand(listing.brand)}
                                    </p>
                                )}
                            </div>

                            <div>
                                <p className="m-0 font-sans text-3xl font-semibold text-[#30251f]">
                                    {formatCurrency(listing.pricing.price)}
                                    {listing.listingType === LISTING_TYPES.RENT && (
                                        <span className="ml-1 text-base font-normal text-[#62554d]">
                                            {text.perDay}
                                        </span>
                                    )}
                                </p>
                                <p className="mt-1 mb-0 font-sans text-sm text-[#62554d]">
                                    {text.originalPrice}{' '}
                                    <span className="line-through">
                                        {formatCurrency(listing.pricing.originalPrice)}
                                    </span>
                                </p>
                                {securityDeposit(listing) !== null && (
                                    <p className="mt-1 mb-0 font-sans text-sm text-[#62554d]">
                                        {text.securityDeposit}{' '}
                                        <span className="font-semibold text-[#30251f]">
                                            {formatCurrency(securityDeposit(listing))}
                                        </span>
                                    </p>
                                )}
                            </div>

                            <Link to={checkoutUrl(listing.listingId)} className={primaryButtonClass}>
                                {listing.listingType === LISTING_TYPES.RENT ? text.rentNow : text.buyNow}
                            </Link>

                            <DetailRows title={text.itemDetails} rows={itemRows(text, listing.details)} />

                            {listing.usage && (
                                <DetailRows title={text.usageAndCondition} rows={usageRows(text, listing.usage)} />
                            )}
                        </div>
                    </div>
                )}
            </div>
        </article>
    );
}
