import { Link, useSearchParams } from 'react-router-dom';

import ClothingCard from '../components/ClothingCard.jsx';

import userDisplayStrings from '../constants/userDisplayStrings.jsx';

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

    const category = rentalCategories.find(
        item => item.id === categoryId,
    );

    const unknownCategory = Boolean(categoryId && !category);

    const isComingSoon = Boolean(
        category && !category.isLaunched,
    );

    const listings = rentalListings.filter(item => {
        const itemCategory = rentalCategories.find(
            entry => entry.id === item.categoryId,
        );

        return (
            !unknownCategory &&
            itemCategory?.isLaunched === true &&
            (!categoryId || item.categoryId === categoryId)
        );
    });

    const comingSoonText = userDisplayStrings.home.comingSoon;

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
                        : userDisplayStrings.home.categoriesSubtitle
                }
            </p>

            <nav
                aria-label={text.categoriesNavigation}
                className="my-7 flex flex-wrap gap-3 font-sans"
            >
                {rentalCategories.map(item => (
                    item.isLaunched ? (
                        <Link
                            key={item.id}
                            to={categoryUrl(item.id)}
                            aria-current={
                                categoryId === item.id
                                    ? 'page'
                                    : undefined
                            }
                            className="
                                rounded-full border border-solid
                                border-[#570b24] bg-[#570b24]
                                px-4 py-2 text-sm
                                text-white no-underline
                            "
                        >
                            {item.title}
                        </Link>
                    ) : (
                        <span
                            key={item.id}
                            className="
                                inline-flex flex-wrap items-center
                                gap-2 rounded-full
                                border border-solid border-[#e3d5c4]
                                bg-[#f2ece4] px-4 py-2
                                text-sm text-[#62554d]
                            "
                        >
                            {item.title}

                            <span className="text-xs">
                                {comingSoonText}
                            </span>
                        </span>
                    )
                ))}
            </nav>

            {listings.length > 0 ? (
                <>
                    <p
                        role="status"
                        className="
                            my-5 font-sans text-sm text-[#62554d]
                        "
                    >
                        {text.resultsCount(listings.length)}
                    </p>

                    <div
                        className="
                            grid grid-cols-1 gap-6
                            sm:grid-cols-2 lg:grid-cols-4
                        "
                    >
                        {listings.map(item => (
                            <div key={item.id}>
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
                        {
                            isComingSoon
                                ? comingSoonText
                                : text.noResultsTitle
                        }
                    </h2>

                    <p
                        className="
                            mx-auto mt-4 mb-6 max-w-xl
                            font-sans leading-relaxed text-[#62554d]
                        "
                    >
                        {
                            isComingSoon
                                ? userDisplayStrings.home.categoriesSubtitle
                                : text.noResultsDescription
                        }
                    </p>

                    <Link
                        to={urls.categories}
                        className="
                            inline-flex rounded-xl bg-[#570b24]
                            px-6 py-3 font-sans font-semibold
                            text-white no-underline
                        "
                    >
                        {text.backToCategories}
                    </Link>
                </div>
            )}
        </section>
    );
}