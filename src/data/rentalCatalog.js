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

// Match categories to their photographs in the existing image sheet.
const categoryImagePositions = {
    'home-essentials': '0% 0%',
    'homes-spaces': '100% 0%',
    clothing: '0% 100%',
    'tools-equipment': '33.333333% 100%',
    vehicles: '66.666667% 100%',
};

export const rentalCategories =
    userDisplayStrings.home.categories.map(category => ({
        ...category,
        imagePosition:
            categoryImagePositions[category.id] ?? '0% 0%',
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