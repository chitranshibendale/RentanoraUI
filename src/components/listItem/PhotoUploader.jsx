import { useEffect, useRef, useState } from 'react';

import MarketplaceIcon from '../MarketplaceIcon.jsx';
import userDisplayStrings from '../../constants/userDisplayStrings.jsx';
import compressImage, {
    ACCEPTED_IMAGE_TYPES,
    IMAGE_ERRORS,
} from '../../utils/compressImage.js';

const PHOTO_STATUS = Object.freeze({
    PROCESSING: 'processing',
    READY: 'ready',
});

const tileClassName = `
    relative box-border aspect-square w-full overflow-hidden
    rounded-xl border border-dashed
`;

export default function PhotoUploader({
                                          photos,
                                          setPhotos,
                                          maxPhotos,
                                          error,
                                      }) {
    const text = userDisplayStrings.listItem;
    const inputRef = useRef(null);
    const photosRef = useRef(photos);
    const [message, setMessage] = useState('');

    photosRef.current = photos;

    useEffect(() => () => {
        photosRef.current.forEach(photo => {
            if (photo.previewUrl) {
                URL.revokeObjectURL(photo.previewUrl);
            }
        });
    }, []);

    const remainingSlots = maxPhotos - photos.length;
    const emptySlots = Math.max(0, remainingSlots - 1);

    async function addFiles(fileList) {
        const files = Array.from(fileList ?? []);
        setMessage('');

        if (files.length === 0) {
            return;
        }

        if (files.length > remainingSlots) {
            setMessage(text.photoLimitReached(maxPhotos));
        }

        const accepted = files.slice(0, Math.max(0, remainingSlots));

        const pending = accepted.map(file => ({
            id: crypto.randomUUID(),
            file,
            previewUrl: null,
            status: PHOTO_STATUS.PROCESSING,
        }));

        setPhotos(current => [...current, ...pending]);

        for (const item of pending) {
            try {
                const compressed = await compressImage(item.file);
                const previewUrl = URL.createObjectURL(compressed);

                setPhotos(current =>
                    current.map(photo =>
                        photo.id === item.id
                            ? {
                                ...photo,
                                file: compressed,
                                previewUrl,
                                status: PHOTO_STATUS.READY,
                            }
                            : photo
                    )
                );
            } catch (compressError) {
                setPhotos(current =>
                    current.filter(photo => photo.id !== item.id)
                );

                setMessage(
                    compressError.code === IMAGE_ERRORS.UNSUPPORTED_TYPE
                        ? text.photoTypeError
                        : text.photoProcessError
                );
            }
        }
    }

    function removePhoto(id) {
        setPhotos(current => {
            const photo = current.find(item => item.id === id);

            if (photo?.previewUrl) {
                URL.revokeObjectURL(photo.previewUrl);
            }

            return current.filter(item => item.id !== id);
        });

        setMessage('');
    }

    const visibleMessage = message || error;

    return (
        <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_17rem]">
            <div>
                <p className="mt-0 mb-4 font-sans text-sm leading-relaxed text-[#45301f]">
                    {text.photosDescription(maxPhotos)}
                </p>

                <ul
                    className="
                        m-0 grid list-none grid-cols-3 gap-3 p-0
                        sm:grid-cols-5
                    "
                >
                    {photos.map((photo, index) => (
                        <li
                            key={photo.id}
                            className={`${tileClassName} border-[#d9c9bb] bg-[#f6ede6]`}
                        >
                            {photo.status === PHOTO_STATUS.READY ? (
                                <img
                                    src={photo.previewUrl}
                                    alt={text.photoAlt(index + 1)}
                                    className="h-full w-full object-cover"
                                />
                            ) : (
                                <span
                                    role="status"
                                    className="
                                        flex h-full items-center justify-center
                                        font-sans text-xs text-[#75675c]
                                    "
                                >
                                    {text.preparingPhoto}
                                </span>
                            )}

                            <button
                                type="button"
                                onClick={() => removePhoto(photo.id)}
                                aria-label={text.removePhoto(index + 1)}
                                className="
                                    absolute top-1.5 right-1.5 flex h-7 w-7
                                    cursor-pointer items-center justify-center
                                    rounded-full border-0 bg-white/90
                                    text-[#570b24] shadow-sm
                                "
                            >
                                <MarketplaceIcon name="close" className="h-4 w-4" />
                            </button>
                        </li>
                    ))}

                    {remainingSlots > 0 && (
                        <li>
                            <button
                                type="button"
                                onClick={() => inputRef.current?.click()}
                                className={`
                                    ${tileClassName}
                                    flex cursor-pointer flex-col items-center
                                    justify-center gap-2 border-[#b0574a]
                                    bg-[#fbefea] font-sans text-sm
                                    font-semibold text-[#570b24]
                                    hover:bg-[#f8e3dc]
                                `}
                            >
                                <MarketplaceIcon name="cloudUpload" className="h-8 w-8" />
                                {text.uploadPhotos}
                            </button>
                        </li>
                    )}

                    {Array.from({ length: emptySlots }, (_, index) => (
                        <li
                            key={`empty-${index}`}
                            aria-hidden="true"
                            className={`
                                ${tileClassName}
                                flex items-center justify-center
                                border-[#dccbc0] text-[#b8a598]
                            `}
                        >
                            <MarketplaceIcon name="image" className="h-8 w-8" />
                        </li>
                    ))}
                </ul>

                <input
                    ref={inputRef}
                    type="file"
                    accept={ACCEPTED_IMAGE_TYPES.join(',')}
                    multiple
                    onChange={event => {
                        addFiles(event.target.files);
                        event.target.value = '';
                    }}
                    className="sr-only"
                    tabIndex={-1}
                    aria-hidden="true"
                />

                {visibleMessage && (
                    <p role="alert" className="mt-3 mb-0 font-sans text-xs text-[#b3261e]">
                        {visibleMessage}
                    </p>
                )}
            </div>

            <aside
                className="
                    self-start rounded-xl bg-[#f8e9e6] px-5 py-4
                    font-sans text-sm text-[#30251f]
                "
            >
                <p className="mt-0 mb-3 flex items-center gap-2 font-semibold text-[#570b24]">
                    <MarketplaceIcon name="upload" className="h-5 w-5" />
                    {text.photoGuidelines}
                </p>

                <ul className="m-0 grid list-none gap-2 p-0">
                    {text.photoGuidelineItems.map(item => (
                        <li key={item} className="flex gap-2 leading-snug">
                            <MarketplaceIcon name="check" className="h-4 w-4 text-[#30251f]" />
                            {item}
                        </li>
                    ))}
                </ul>
            </aside>
        </div>
    );
}