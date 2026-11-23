import {
    HTTP_HEADERS,
    HTTP_METHODS,
    HTTP_STATUS,
    JSON_CONTENT_TYPE,
    LISTING_API_PATHS,
    listingApiPath,
    PHOTO_UPLOAD_ERROR_PREFIX,
} from '../constants/apiConstants.js';
import { CUSTOM_SIZE, LISTING_TYPES, RENT_PRICE_PERCENT_OF_ORIGINAL } from '../constants/listItemOptions.js';

import { apiRequest } from './api.js';

function postJson(path, body) {
    return apiRequest(path, {
        method: HTTP_METHODS.POST,
        headers: {
            [HTTP_HEADERS.CONTENT_TYPE]: JSON_CONTENT_TYPE,
        },
        body: JSON.stringify(body),
    });
}

/**
 * Uploads the seller's photos straight to S3 and returns their image ids in
 * the same order. The proxy issues one presigned PUT URL per photo; each URL
 * only accepts that file's exact type and size plus the signed headers.
 */
export async function uploadListingPhotos(files) {
    const { uploads } = await postJson(LISTING_API_PATHS.IMAGE_UPLOADS, {
        images: files.map(file => ({
            contentType: file.type,
            sizeBytes: file.size,
        })),
    });

    await Promise.all(
        uploads.map((upload, index) => uploadPhoto(upload, files[index]))
    );

    return uploads.map(upload => upload.imageId);
}

async function uploadPhoto({ uploadUrl, headers }, file) {
    const response = await fetch(uploadUrl, {
        method: HTTP_METHODS.PUT,
        headers,
        body: file,
    });

    if (!response.ok) {
        const error = new Error(`${PHOTO_UPLOAD_ERROR_PREFIX} ${response.status}`);
        error.status = response.status;
        throw error;
    }
}

/**
 * Approved (live) listings of one category, newest first. Public: works
 * signed in or signed out.
 */
export async function getLiveListings(category) {
    const query = new URLSearchParams({ category });
    const result = await apiRequest(`${LISTING_API_PATHS.LIVE}?${query}`, {
        method: HTTP_METHODS.GET,
    });

    return result?.listings ?? [];
}

/**
 * One live listing for its details page. Resolves to null when it doesn't
 * exist or isn't live. Through rentanora.com a 404 from the API reaches the
 * browser as the site's HTML page (CloudFront serves index.html for 404s), so
 * a response that isn't JSON is treated as not found as well.
 */
export async function getListing(listingId) {
    try {
        return await apiRequest(listingApiPath(listingId), {
            method: HTTP_METHODS.GET,
        });
    } catch (error) {
        if (error.status === HTTP_STATUS.NOT_FOUND || error instanceof SyntaxError) {
            return null;
        }

        throw error;
    }
}

export async function getMyListings() {
    const result = await apiRequest(LISTING_API_PATHS.MINE, {
        method: HTTP_METHODS.GET,
    });

    return result?.listings ?? [];
}

export function createListing({ listingType, category, form, imageIds }) {
    return postJson(
        LISTING_API_PATHS.CREATE,
        buildListingRequest({ listingType, category, form, imageIds })
    );
}

/**
 * Rent listings have no seller-entered price: customers pay a fixed share of
 * the original price for the standard rental period.
 */
function rentPrice(originalPrice) {
    return Math.max(1, Math.round(Number(originalPrice) * RENT_PRICE_PERCENT_OF_ORIGINAL / 100));
}

/**
 * Maps the List Your Item form to the CreateListing request. Category
 * attributes go into the category-neutral details map; usage is sent only
 * for rent listings and brand only when filled in.
 */
function buildListingRequest({ listingType, category, form, imageIds }) {
    const details = {
        collection: form.collection,
        outfitCategory: form.outfitCategory,
        outfitType: form.outfitType,
        size: form.size,
    };

    if (form.size === CUSTOM_SIZE) {
        details.customSize = form.customSize.trim();
    }

    const brand = form.brand.trim();

    return {
        listingType,
        category,
        title: form.title.trim(),
        details,
        ...(listingType === LISTING_TYPES.RENT && {
            usage: {
                purchasedAgo: form.purchasedAgo,
                timesUsed: form.timesUsed,
                condition: form.condition,
            },
        }),
        pricing: {
            price: listingType === LISTING_TYPES.RENT ? rentPrice(form.originalPrice) : Number(form.price),
            originalPrice: Number(form.originalPrice),
        },
        ...(brand && { brand }),
        imageIds,
    };
}
