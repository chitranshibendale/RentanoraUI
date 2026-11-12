import { Link } from 'react-router-dom';

import MarketplaceIcon from '../MarketplaceIcon.jsx';
import userDisplayStrings from '../../constants/userDisplayStrings.jsx';
import urls from '../../constants/urls.js';

const cardClassName = `
    flex min-h-28 w-full items-center gap-4 rounded-2xl
    border-0 px-5 py-4 text-left no-underline
    transition-transform hover:-translate-y-0.5
    focus-visible:outline-2 focus-visible:outline-offset-2
    focus-visible:outline-[#570b24]
`;

const iconClassName = `
    flex h-14 w-14 shrink-0 items-center justify-center
    rounded-xl bg-white/60 text-[#570b24]
`;

const titleClassName = `
    m-0 text-xl font-semibold leading-tight text-[#570b24]
`;

const descriptionClassName = `
    mt-1 mb-0 font-sans text-sm text-[#51413a]
`;

export default function HomeQuickActions() {
    const text = userDisplayStrings.home.quickActions;

    return (
        <section
            aria-labelledby="quick-actions-title"
            className="mx-auto max-w-[1440px] px-5 pt-8 sm:px-8 lg:px-12"
        >
            <div
                className="
                    rounded-3xl border border-solid border-[#eadbcb]
                    bg-[#fffaf5] p-5 shadow-md sm:p-6
                "
            >
                <h2
                    id="quick-actions-title"
                    className="
                        m-0 mb-5 text-center text-2xl
                        font-semibold text-[#570b24] sm:text-3xl
                    "
                >
                    {text.title}
                </h2>

                <div className="grid gap-4 md:grid-cols-3">
                    <a
                        href="#categories"
                        className={`${cardClassName} bg-[#f8e7e3]`}
                    >
                        <span className={iconClassName}>
                            <MarketplaceIcon name="calendar" />
                        </span>

                        <span className="min-w-0 flex-1">
                            <span className={`block ${titleClassName}`}>
                                {text.rentTitle}
                            </span>
                            <span className={`block ${descriptionClassName}`}>
                                {text.rentDescription}
                            </span>
                        </span>

                        <MarketplaceIcon name="arrow" className="text-[#570b24]" />
                    </a>

                    <div
                        aria-disabled="true"
                        className={`${cardClassName} bg-[#efeddf] opacity-75`}
                    >
                        <span className={iconClassName}>
                            <MarketplaceIcon name="search" />
                        </span>

                        <span className="min-w-0 flex-1">
                            <span className={`block ${titleClassName}`}>
                                {text.buyTitle}
                            </span>
                            <span className={`block ${descriptionClassName}`}>
                                {text.buyDescription}
                            </span>
                        </span>
                    </div>

                    <Link
                        to={urls.listGuide}
                        className={`${cardClassName} bg-[#fbecd8]`}
                    >
                        <span className={iconClassName}>
                            <MarketplaceIcon name="plus" />
                        </span>

                        <span className="min-w-0 flex-1">
                            <span className={`block ${titleClassName}`}>
                                {text.listTitle}
                            </span>
                            <span className={`block ${descriptionClassName}`}>
                                {text.listDescription}
                            </span>
                        </span>

                        <MarketplaceIcon name="arrow" className="text-[#570b24]" />
                    </Link>
                </div>
            </div>
        </section>
    );
}