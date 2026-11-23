export const RENTAL_PERIOD_DAYS = 3;
export const RENT_PRICE_PERCENT_OF_ORIGINAL = 20;
export const SELLER_SHARE_PERCENT = 70;
export const RENTANORA_SHARE_PERCENT = 30;

export const LISTING_TYPES = Object.freeze({
    RENT: 'RENT',
    SELL: 'SELL',
});

export const LISTING_CATEGORIES = Object.freeze([
    { value: 'CLOTHING', label: 'Clothing', icon: 'dress', supported: true },
    { value: 'FURNITURE', label: 'Furniture', icon: 'sofa', supported: false },
    { value: 'ELECTRONICS', label: 'Electronics', icon: 'laptop', supported: false },
    { value: 'APPLIANCES', label: 'Appliances', icon: 'washer', supported: false },
    { value: 'HOMES_SPACES', label: 'Homes & Spaces', icon: 'home', supported: false },
    { value: 'TOOLS_EQUIPMENT', label: 'Tools & Equipment', icon: 'wrench', supported: false },
    { value: 'VEHICLES', label: 'Vehicles', icon: 'car', supported: false },
    { value: 'OTHER', label: 'Other', icon: 'more', supported: false },
]);

export const CUSTOM_SIZE = 'CUSTOM';

export const CLOTHING_OPTIONS = Object.freeze({
    collection: [
        { value: 'WOMEN', label: 'Women' },
        { value: 'MEN', label: 'Men' },
    ],
    outfitCategory: [
        { value: 'LEHENGA', label: 'Lehenga' },
        { value: 'SAREE', label: 'Saree' },
        { value: 'GOWN', label: 'Gown' },
        { value: 'ANARKALI', label: 'Anarkali' },
        { value: 'SHERWANI', label: 'Sherwani' },
        { value: 'SUIT', label: 'Suit' },
        { value: 'INDO_WESTERN', label: 'Indo-western' },
        { value: 'OTHER_OCCASION_WEAR', label: 'Other occasion wear' },
    ],
    outfitType: [
        { value: 'BRIDAL', label: 'Bridal' },
        { value: 'PRE_BRIDAL', label: 'Pre-bridal (haldi, mehendi, sangeet)' },
        { value: 'PARTY_OCCASION', label: 'Party & occasion' },
    ],
    size: [
        { value: 'XS', label: 'XS' },
        { value: 'S', label: 'S' },
        { value: 'M', label: 'M' },
        { value: 'L', label: 'L' },
        { value: 'XL', label: 'XL' },
        { value: 'XXL', label: 'XXL' },
        { value: 'FREE_SIZE', label: 'Free size' },
        { value: 'CUSTOM', label: 'Custom' },
    ],
});

export const USAGE_OPTIONS = Object.freeze({
    purchasedAgo: [
        { value: 'LESS_THAN_1_YEAR', label: 'Less than 1 year ago' },
        { value: 'ONE_TO_TWO_YEARS', label: '1–2 years ago' },
        { value: 'TWO_TO_THREE_YEARS', label: '2–3 years ago' },
        { value: 'MORE_THAN_3_YEARS', label: 'More than 3 years ago' },
    ],
    timesUsed: [
        { value: 'NEVER', label: 'Never' },
        { value: 'ONCE', label: 'Once' },
        { value: 'TWICE', label: 'Twice' },
        { value: 'THREE_TO_FIVE', label: '3–5 times' },
        { value: 'MORE_THAN_FIVE', label: 'More than 5 times' },
    ],
    condition: [
        { value: 'NEW_UNUSED', label: 'New (unused)' },
        { value: 'LIKE_NEW', label: 'Like new' },
        { value: 'VERY_GOOD', label: 'Very good' },
        { value: 'GOOD', label: 'Good' },
    ],
});

export const MAX_LISTING_PHOTOS = 5;
export const MAX_TITLE_LENGTH = 100;
export const MAX_BRAND_LENGTH = 60;
export const MAX_CUSTOM_SIZE_LENGTH = 50;