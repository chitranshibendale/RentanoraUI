import { Link, useSearchParams } from 'react-router-dom';

import ClothingCard from '../components/ClothingCard.jsx';
import RentalSearch from '../components/RentalSearch.jsx';

import {
    marketplaceText as text,
    SEARCH_PARAMS,
} from '../constants/marketplaceConstants.js';

import urls from '../constants/urls.js';

import {
    categoryUrl,
    rentalCategories,
    rentalListings,
} from '../data/rentalCatalog.js';

export default function Browse() {
    const [params] = useSearchParams();

    const categoryId = params.get(SEARCH_PARAMS.category) ?? '';
    const query = (params.get(SEARCH_PARAMS.query) ?? '').trim();
    const location = (params.get(SEARCH_PARAMS.location) ?? '').trim();

    const category = rentalCategories.find(
        item => item.id === categoryId,
    );

    const unknownCategory = Boolean(categoryId && !category);

    const listings = rentalListings.filter(item => {
        const itemCategory = rentalCategories.find(
            entry => entry.id === item.categoryId,
        );

        const searchable =
            `${item.name} ${itemCategory?.title ?? ''}`.toLowerCase();

        return (
            !unknownCategory &&
            (!categoryId || item.categoryId === categoryId) &&
            (!query || searchable.includes(query.toLowerCase())) &&
            (
                !location ||
                (item.city ?? '')
                    .toLowerCase()
                    .includes(location.toLowerCase())
            )
        );
    });

    function categoryLinkClass(isActive) {
        return `
            rounded-full border border-solid border-[#d9c9bb]
            px-4 py-2 text-sm no-underline
            ${
            isActive
                ? 'bg-[#570b24] text-white'
                : 'bg-white text-[#570b24]'
        }
        `;
    }

    return (
        <section
            className="
                mx-auto w-full max-w-[1440px]
                px-5 py-10 text-[#30251f]
                sm:px-8 lg:px-12
            "
        >
            <Link
                to={urls.categories}
                className="
                    font-sans text-sm text-[#570b24]
                    underline underline-offset-4
                "
            >
                {text.backToCategories}
            </Link>

            <h1
                className="
                    mt-7 mb-3 text-4xl font-semibold
                    text-[#570b24] sm:text-5xl
                "
            >
                {
                    unknownCategory
                        ? text.unknownCategoryTitle
                        : category?.title ?? text.browseTitle
                }
            </h1>

            <p
                className="
                    mt-0 mb-7 font-sans
                    leading-relaxed text-[#62554d]
                "
            >
                {
                    unknownCategory
                        ? text.unknownCategoryDescription
                        : text.browseDescription
                }
            </p>

            <RentalSearch
                key={params.toString()}
                query={query}
                location={location}
                category={unknownCategory ? '' : categoryId}
            />

            <nav
                aria-label={text.categoriesNavigation}
                className="my-7 flex flex-wrap gap-3 font-sans"
            >
                <Link
                    to={urls.browse}
                    aria-current={!categoryId ? 'page' : undefined}
                    className={categoryLinkClass(!categoryId)}
                >
                    {text.allCategories}
                </Link>

                {rentalCategories.map(item => (
                    <Link
                        key={item.id}
                        to={categoryUrl(item.id)}
                        aria-current={
                            categoryId === item.id ? 'page' : undefined
                        }
                        className={categoryLinkClass(
                            categoryId === item.id,
                        )}
                    >
                        {item.title}
                    </Link>
                ))}
            </nav>

            <p
                role="status"
                className="my-5 font-sans text-sm text-[#62554d]"
            >
                {text.resultsCount(listings.length)}
            </p>

            {listings.length > 0 ? (
                <>
                    <p
                        className="
                            mb-6 rounded-xl bg-[#f2e8da] p-4
                            font-sans text-sm leading-relaxed
                        "
                    >
                        {text.exampleNotice}
                    </p>

                    <div
                        className="
                            grid grid-cols-1 gap-6
                            sm:grid-cols-2 lg:grid-cols-4
                        "
                    >
                        {listings.map(item => (
                            <div key={item.id}>
                                <p
                                    className="
                                        mt-0 mb-3 font-sans text-xs
                                        font-semibold tracking-wide
                                        text-[#570b24]
                                    "
                                >
                                    {text.exampleLabel}
                                </p>

                                <ClothingCard clothing={item} />

                                <p
                                    className="
                                        mt-2 font-sans text-sm
                                        text-[#62554d]
                                    "
                                >
                                    {item.city}
                                </p>
                            </div>
                        ))}
                    </div>
                </>
            ) : (
                <div
                    className="
                        rounded-2xl border border-solid
                        border-[#e3d5c4] bg-[#fffaf3]
                        px-6 py-14 text-center
                    "
                >
                    <h2 className="m-0 text-2xl text-[#570b24]">
                        {text.noResultsTitle}
                    </h2>

                    <p
                        className="
                            mx-auto mt-4 mb-6 max-w-xl
                            font-sans leading-relaxed text-[#62554d]
                        "
                    >
                        {text.noResultsDescription}
                    </p>

                    <Link
                        to={urls.browse}
                        className="
                            inline-flex rounded-xl bg-[#570b24]
                            px-6 py-3 font-sans font-semibold
                            text-white no-underline
                        "
                    >
                        {text.clearFilters}
                    </Link>
                </div>
            )}
        </section>
    );
}