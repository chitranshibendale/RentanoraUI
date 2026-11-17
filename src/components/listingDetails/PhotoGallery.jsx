import { useState } from 'react';

import MarketplaceIcon from '../MarketplaceIcon.jsx';
import userDisplayStrings from '../../constants/userDisplayStrings.jsx';
import { LISTING_IMAGE_SIZES, listingImageUrl } from '../../constants/apiConstants.js';

export default function PhotoGallery({ title, imageIds }) {
    const text = userDisplayStrings.listingDetails;
    const [selected, setSelected] = useState(0);

    if (imageIds.length === 0) {
        return (
            <div
                className="
                    flex aspect-[4/5] items-center justify-center rounded-2xl
                    bg-[#f6ede6] text-[#b8a598]
                "
            >
                <MarketplaceIcon name="image" className="h-10 w-10" />
            </div>
        );
    }

    return (
        <div className="grid gap-3">
            <img
                src={listingImageUrl(imageIds[selected], LISTING_IMAGE_SIZES.LARGE)}
                alt={text.photoAlt(title, selected + 1)}
                className="
                    block aspect-[4/5] w-full rounded-2xl bg-[#f6ede6]
                    object-cover
                "
            />

            {imageIds.length > 1 && (
                <ul className="m-0 grid list-none grid-cols-5 gap-2 p-0">
                    {imageIds.map((imageId, index) => (
                        <li key={imageId}>
                            <button
                                type="button"
                                onClick={() => setSelected(index)}
                                aria-label={text.showPhoto(index + 1)}
                                aria-pressed={index === selected}
                                className={`
                                    block aspect-square w-full cursor-pointer
                                    overflow-hidden rounded-xl border-2 border-solid
                                    bg-[#f6ede6] p-0
                                    ${index === selected ? 'border-[#570b24]' : 'border-transparent'}
                                `}
                            >
                                <img
                                    src={listingImageUrl(imageId, LISTING_IMAGE_SIZES.THUMB)}
                                    alt=""
                                    loading="lazy"
                                    className="h-full w-full object-cover"
                                />
                            </button>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}
