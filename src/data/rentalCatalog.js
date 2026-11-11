import clothes from './Clothes.js';
import userDisplayStrings from '../constants/userDisplayStrings.jsx';
import urls from '../constants/urls.js';
import { SEARCH_PARAMS } from '../constants/marketplaceConstants.js';

import heroImage from '../assets/rental-hero.webp';

import clothingImage from '../assets/categories/clothing.webp';
import furnitureImage from '../assets/categories/furniture.webp';
import electronicsAppliancesImage from '../assets/categories/electronics-appliances.webp';
import homesSpacesImage from '../assets/categories/homes-spaces.webp';
import toolsEquipmentImage from '../assets/categories/tools-equipment.webp';
import vehiclesImage from '../assets/categories/vehicles.webp';

export const homeImages = {
    hero: heroImage,
};

const categoryImages = {
    clothing: clothingImage,
    furniture: furnitureImage,
    'electronics-appliances': electronicsAppliancesImage,
    'homes-spaces': homesSpacesImage,
    'tools-equipment': toolsEquipmentImage,
    vehicles: vehiclesImage,
};

export const rentalCategories =
    userDisplayStrings.home.categories.map(category => ({
        ...category,
        image: categoryImages[category.id],
    }));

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