import { useState } from 'react';

import MarketplaceIcon from '../MarketplaceIcon.jsx';
import userDisplayStrings from '../../constants/userDisplayStrings.jsx';
import { listingThumbnailUrl } from '../../constants/apiConstants.js';
import { LISTING_TYPES } from '../../constants/listItemOptions.js';

const STATUS_STYLES = {
    PENDING_REVIEW: 'bg-[#f3e6dc] text-[#45301f]',
    ACTIVE: 'bg-[#e8f1dc] text-[#356319]',
    PAUSED: 'bg-[#efe9e4] text-[#62554d]',
    SOLD: 'bg-[#f8e9e6] text-[#570b24]',
    REMOVED: 'bg-[#fbeceb] text-[#9c3029]',
};

const DATE_FORMAT = { day: 'numeric', month: 'short', year: 'numeric' };

function formatRupees(rupees) {
    return `₹${rupees.toLocaleString('en-IN')}`;
}

export default function SellerListingCard({ listing }) {
    const text = userDisplayStrings.myListings;
    const [photoFailed, setPhotoFailed] = useState(false);
    const [showEarnings, setShowEarnings] = useState(false);

    const isRent = listing.listingType === LISTING_TYPES.RENT;
    const showPhoto = listing.coverImageId && !photoFailed;
    const listedOn = new Date(listing.createdAt).toLocaleDateString('en-IN', DATE_FORMAT);
    const hasEarnings = isRent && listing.sellerEarnings != null;
    const earningsId = `earnings-${listing.listingId}`;

    return (
        <li
            className="
                flex gap-4 rounded-2xl border border-solid border-[#ecdcd2]
                bg-[#fffaf6] p-3 sm:p-4
            "
        >
            <div
                className="
                    flex h-24 w-24 shrink-0 items-center justify-center
                    overflow-hidden rounded-xl bg-[#f6ede6] text-[#b8a598]
                    sm:h-28 sm:w-28
                "
            >
                {showPhoto ? (
                    <img
                        src={listingThumbnailUrl(listing.coverImageId)}
                        alt={text.photoAlt(listing.title)}
                        loading="lazy"
                        onError={() => setPhotoFailed(true)}
                        className="h-full w-full object-cover"
                    />
                ) : (
                    <MarketplaceIcon name="image" className="h-8 w-8" />
                )}
            </div>

            <div className="flex min-w-0 flex-1 flex-col justify-center gap-2">
                <div className="flex flex-wrap items-start justify-between gap-2">
                    <h2 className="m-0 truncate font-sans text-lg font-semibold text-[#30251f]">
                        {listing.title}
                    </h2>

                    <span
                        className={`
                            shrink-0 rounded-full px-3 py-1 font-sans text-xs
                            font-semibold ${STATUS_STYLES[listing.status] ?? STATUS_STYLES.PAUSED}
                        `}
                    >
                        {text.statuses[listing.status] ?? listing.status}
                    </span>
                </div>

                <p className="m-0 font-sans text-sm text-[#45301f]">
                    {isRent ? text.forRent : text.forSale}
                    {' · '}
                    {text.categories[listing.category] ?? listing.category}
                    {' · '}
                    {isRent && `${text.customerPays} `}
                    <span className="font-semibold">
                        {formatRupees(listing.customerPrice)}
                        {isRent && text.rentalPeriod}
                    </span>
                </p>

                {hasEarnings && (
                    <button
                        type="button"
                        aria-expanded={showEarnings}
                        aria-controls={earningsId}
                        onClick={() => setShowEarnings(current => !current)}
                        className="
                            inline-flex w-fit cursor-pointer items-center gap-1.5
                            border-0 bg-transparent p-0 font-sans text-sm
                            font-semibold text-[#570b24] underline underline-offset-4
                        "
                    >
                        <MarketplaceIcon name="info" className="h-4 w-4" />
                        {text.earningsToggle}
                    </button>
                )}

                {hasEarnings && showEarnings && (
                    <section
                        id={earningsId}
                        aria-label={text.earningsTitle}
                        className="rounded-xl bg-[#f3e6dc] p-4 font-sans text-sm text-[#45301f]"
                    >
                        <p className="m-0 font-semibold text-[#30251f]">{text.earningsTitle}</p>
                        <p className="mt-1 mb-3 leading-relaxed">
                            {text.earningsExplanation(
                                formatRupees(listing.customerPrice),
                                formatRupees(listing.pricing.originalPrice),
                            )}
                        </p>

                        <dl className="m-0 grid gap-1.5">
                            <div className="flex justify-between gap-4">
                                <dt>{text.sellerShare}</dt>
                                <dd className="m-0 font-semibold text-[#356319]">
                                    {formatRupees(listing.sellerEarnings)}
                                </dd>
                            </div>
                            <div className="flex justify-between gap-4">
                                <dt>{text.rentanoraShare}</dt>
                                <dd className="m-0 font-semibold">{formatRupees(listing.rentanoraShare)}</dd>
                            </div>
                        </dl>

                        <p className="mt-3 mb-0 text-xs text-[#62554d]">{text.earningsNote}</p>
                    </section>
                )}

                <p className="m-0 font-sans text-xs text-[#75675c]">
                    {text.listedOn(listedOn)}
                </p>
            </div>
        </li>
    );
}
