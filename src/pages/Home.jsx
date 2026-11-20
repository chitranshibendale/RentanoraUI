import { Link } from 'react-router-dom';

import CategoryCard from '../components/CategoryCard.jsx';
import MarketplaceIcon from '../components/MarketplaceIcon.jsx';
import userDisplayStrings from '../constants/userDisplayStrings.jsx';
import { marketplaceText } from '../constants/marketplaceConstants.js';
import urls from '../constants/urls.js';
import CompleteLookBanner from '../components/home/CompleteLookBanner.jsx';
import HomeShopActions from '../components/home/HomeShopActions.jsx';

import {
    categoryUrl,
    homeImages,
    rentalCategories,
} from '../data/rentalCatalog.js';

const stepIcons = ['search', 'calendar', 'chat'];

export default function Home() {
    const text = userDisplayStrings.home;

    return (
        <article className="bg-[#faf7f2] text-[#30251f]">
            <section className="relative isolate overflow-hidden bg-[#f7f0e7]">
                <img
                    src={homeImages.hero}
                    alt={text.heroImageAlt}
                    width="1536"
                    height="1024"
                    fetchPriority="high"
                    className="
                        absolute inset-0 -z-20 h-full w-full
                        object-cover object-right
                        opacity-30 lg:opacity-100
                    "
                />

                <div
                    className="
                        absolute inset-0 -z-10 bg-linear-to-r
                        from-[#faf7f2] via-[#faf7f2]/90
                        to-[#faf7f2]/10 lg:via-[#faf7f2]/75
                    "
                />

                <div
                    className="
                        mx-auto max-w-[1440px]
                        px-5 py-12 sm:px-8 sm:py-16
                        lg:px-12 lg:py-16
                    "
                >
                    <div className="max-w-[780px]">
                        <p
                            className="
                                    mt-0 mb-5 inline-flex rounded-full
                                    border border-solid border-[#d9bd85]
                                    bg-[#f2e4ce] px-4 py-2
                                    font-sans text-sm font-semibold
                                    tracking-wide text-[#570b24]"
                        >
                            {text.launchLabel}
                        </p>
                        <h1
                            className="
                                m-0 text-[clamp(2.4rem,4.5vw,4.5rem)]
                                font-semibold leading-[1.08]
                                tracking-tight text-[#570b24]
                            "
                        >
                            {text.title}

                            <span className="block">
                                {text.titleSecondLine}
                            </span>

                            <span className="block">
                                {text.titleThirdLine}
                            </span>
                        </h1>

                        <p
                            className="
                                mt-6 mb-0 max-w-[540px]
                                font-sans text-lg leading-relaxed
                                sm:text-xl
                            "
                        >
                            {text.subtitle}
                        </p>

                        <div
                            aria-hidden="true"
                            className="
                                mt-6 h-1 w-14 rounded-full
                                bg-[#ad7a20]
                            "
                        />
                    </div>
                </div>
            </section>

            <HomeShopActions />

            <CompleteLookBanner />

            <section
                id="categories"
                aria-labelledby="categories-title"
                className="
                    mx-auto max-w-[1440px] scroll-mt-6
                    px-5 py-14 sm:px-8 lg:px-12
                "
            >
                <div className="mb-9 text-center">
                    <h2
                        id="categories-title"
                        className="
                            m-0 text-[clamp(2rem,3.5vw,3.25rem)]
                            font-semibold tracking-tight text-[#570b24]
                        "
                    >
                        {text.categoriesTitle}
                    </h2>

                    <p
                        className="
                            mt-3 mb-0 font-sans text-base
                            leading-relaxed text-[#62554d]
                            sm:text-lg
                        "
                    >
                        {text.categoriesSubtitle}
                    </p>
                </div>

                <div
                    className="grid grid-cols-1 gap-5
                               min-[400px]:grid-cols-2
                               lg:grid-cols-3"
                >
                    {rentalCategories.map(category => (
                        <CategoryCard
                            key={category.id}
                            category={category}
                            to={categoryUrl(category.id)}
                        />
                    ))}
                </div>
            </section>

            <section
                className="
                    mx-auto max-w-[1440px]
                    px-5 pb-14 sm:px-8 lg:px-12
                "
            >
                <div
                    className="
                        grid overflow-hidden rounded-3xl
                        bg-[#f2e8da] md:grid-cols-[1.3fr_1fr]
                    "
                >
                    <div className="px-6 py-9 sm:p-10 lg:p-12">
                        <h2
                            className="
                                m-0 text-[clamp(2rem,3vw,2.8rem)]
                                font-semibold leading-tight
                                text-[#570b24]
                            "
                        >
                            {text.ownerTitle}
                        </h2>

                        <p
                            className="
                                mt-4 mb-0 max-w-xl
                                font-sans text-base leading-relaxed
                            "
                        >
                            {text.ownerDescription}
                        </p>

                        <Link
                            to={urls.listGuide}
                            className="
                                mt-6 inline-flex items-center gap-2
                                rounded-xl bg-[#570b24] px-6 py-3
                                font-sans font-semibold text-white
                                no-underline transition-colors
                                hover:bg-[#760f32]
                            "
                        >
                            {text.ownerButton}

                            <MarketplaceIcon name="arrow" />
                        </Link>

                        <p
                            className="
                                mt-4 mb-0 max-w-md
                                font-sans text-sm leading-relaxed
                                text-[#62554d]
                            "
                        >
                            {marketplaceText.listingGuideNote}
                        </p>
                    </div>

                    <img
                        src={homeImages.hero}
                        alt={text.ownerImageAlt}
                        width="1536"
                        height="1024"
                        loading="lazy"
                        className="
                            block h-64 w-full
                            object-cover object-right md:h-full
                        "
                    />
                </div>
            </section>

            <section
                aria-labelledby="rental-steps-title"
                className="
                    mx-auto max-w-[1440px]
                    px-5 pb-16 sm:px-8 lg:px-12
                "
            >
                <h2
                    id="rental-steps-title"
                    className="
                        m-0 text-center text-3xl
                        font-semibold text-[#570b24] sm:text-4xl
                    "
                >
                    {text.stepsTitle}
                </h2>

                <ol
                    className="
                        mt-9 mb-0 grid list-none
                        gap-8 p-0 md:grid-cols-3
                    "
                >
                    {text.steps.map((step, index) => (
                        <li key={step.id} className="flex gap-4">
                            <span
                                className="
                                    flex h-14 w-14 shrink-0
                                    items-center justify-center
                                    rounded-full bg-[#f2e4ce]
                                    text-[#570b24]
                                "
                            >
                                <MarketplaceIcon name={stepIcons[index]} />
                            </span>

                            <div>
                                <h3
                                    className="
                                        m-0 font-sans text-lg
                                        font-semibold text-[#570b24]
                                    "
                                >
                                    {index + 1}. {step.title}
                                </h3>

                                <p
                                    className="
                                        mt-2 mb-0 font-sans text-sm
                                        leading-relaxed text-[#62554d]
                                    "
                                >
                                    {step.description}
                                </p>
                            </div>
                        </li>
                    ))}
                </ol>
            </section>
        </article>
    );
}