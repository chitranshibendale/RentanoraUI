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

    const isRent = listing.listingType === LISTING_TYPES.RENT;
    const showPhoto = listing.coverImageId && !photoFailed;
    const listedOn = new Date(listing.createdAt).toLocaleDateString('en-IN', DATE_FORMAT);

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

                <p className="m-0 font-sans text-xs text-[#75675c]">
                    {text.listedOn(listedOn)}
                </p>
            </div>
        </li>
    );
}
