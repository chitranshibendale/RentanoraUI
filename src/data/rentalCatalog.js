import clothes from './Clothes.js';
import userDisplayStrings from '../constants/userDisplayStrings.jsx';
import urls from '../constants/urls.js';
import { SEARCH_PARAMS } from '../constants/marketplaceConstants.js';

import categoryImage from '../assets/rental-categories.png';
import heroImage from '../assets/rental-hero.png';

export const homeImages = {
    hero: heroImage,
    categories: categoryImage,
};

export const rentalCategories =
    userDisplayStrings.home.categories.map((category, index) => ({
        ...category,
        imagePosition:
            `${((index % 4) / 3) * 100}% ${Math.floor(index / 4) * 100}%`,
    }));

// Use the existing clothing data as an example for the UI.
export const rentalListings = clothes.map(item => ({
    ...item,
    categoryId: 'clothing',
}));

export function categoryUrl(categoryId) {
    const params = new URLSearchParams({
        [SEARCH_PARAMS.category]: categoryId,
    });

    return `${urls.browse}?${params.toString()}`;
}