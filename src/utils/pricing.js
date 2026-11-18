import { LISTING_TYPES } from '../constants/listItemOptions.js';

const DEPOSIT_SHARE_OF_DAILY_RENT = 0.5;

/**
 * Security deposit for a rental: half the daily rent, in paise.
 * Items listed for sale have no deposit (null).
 */
export function securityDeposit(listing) {
    if (listing.listingType !== LISTING_TYPES.RENT) {
        return null;
    }

    return Math.round(listing.pricing.price * DEPOSIT_SHARE_OF_DAILY_RENT);
}
