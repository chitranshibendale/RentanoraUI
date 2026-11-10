export const SEARCH_PARAMS = {
    query: 'q',
    location: 'location',
    category: 'category',
};

export const marketplaceText = {
    categoriesNavigation: 'Rental categories',
    allCategories: 'All categories',
    browseTitle: 'Explore rentals',
    browseDescription:
        'Choose a category or search by item and location.',
    backToCategories: 'Back to categories',
    clearFilters: 'Clear filters',

    noResultsTitle: 'No matching listings yet',
    noResultsDescription:
        'Try another search or explore a different category. More listings will appear as owners add their items.',

    unknownCategoryTitle: 'Category not found',
    unknownCategoryDescription:
        'Choose one of the rental categories to continue.',

    exampleLabel: 'Example listing',
    exampleNotice:
        'This is a preview using an example listing. Rental availability and booking are not enabled yet.',

    listingGuideNote:
        'Ready to share something? Explore our guide to listing your items.',

    resultsCount: count =>
        `${count} ${count === 1 ? 'listing' : 'listings'}`,

    notFoundTitle: 'Page not found',
    notFoundDescription:
        'The page you are looking for could not be found.',
    goHome: 'Go to homepage',
};