import { Link } from 'react-router-dom';

import MarketplaceIcon from '../components/MarketplaceIcon.jsx';
import userDisplayStrings from '../constants/userDisplayStrings.jsx';
import urls from '../constants/urls.js';

export default function Shop() {
    const text = userDisplayStrings.shop;

    return (
        <article className="bg-[#faf7f2] text-[#30251f]">
            <section
                className="
                    mx-auto grid max-w-[900px] justify-items-center gap-5
                    px-5 py-20 text-center sm:px-8 sm:py-28
                "
            >
                <span
                    className="
                        flex h-20 w-20 items-center justify-center rounded-full
                        bg-[#fbebd9] text-[#570b24]
                    "
                >
                    <MarketplaceIcon name="shoppingBag" className="h-10 w-10" />
                </span>

                <p
                    className="
                        m-0 inline-flex rounded-full border border-solid border-[#d9bd85]
                        bg-[#f2e4ce] px-4 py-2 font-sans text-sm font-semibold
                        tracking-wide text-[#570b24]
                    "
                >
                    {text.badge}
                </p>

                <h1 className="m-0 text-[clamp(2.4rem,5vw,4rem)] font-semibold leading-tight text-[#570b24]">
                    {text.title}
                </h1>

                <p className="m-0 max-w-2xl font-sans text-lg leading-relaxed text-[#45301f]">
                    {text.description}
                </p>

                <div className="mt-3 flex flex-wrap justify-center gap-3">
                    <Link
                        to={urls.categories}
                        className="
                            inline-flex items-center gap-2 rounded-xl bg-[#570b24]
                            px-6 py-3 font-sans font-semibold text-white no-underline
                            hover:bg-[#760f32]
                        "
                    >
                        {text.rentButton}
                        <MarketplaceIcon name="arrow" className="h-5 w-5" />
                    </Link>

                    <Link
                        to={urls.home}
                        className="
                            inline-flex items-center rounded-xl border border-solid
                            border-[#570b24] px-6 py-3 font-sans font-semibold
                            text-[#570b24] no-underline hover:bg-[#f2e8da]
                        "
                    >
                        {text.homeButton}
                    </Link>
                </div>
            </section>
        </article>
    );
}
