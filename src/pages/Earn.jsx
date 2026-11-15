import { Link } from 'react-router-dom';

import MarketplaceIcon from '../components/MarketplaceIcon.jsx';
import text from '../constants/earnPageStrings.js';
import { LISTING_TYPES } from '../constants/listItemOptions.js';
import urls from '../constants/urls.js';
import earnHero from '../assets/earn-hero.webp';
import earnRent from '../assets/earn-rent.webp';
import earnSell from '../assets/earn-sell.webp';

const ways = [
    {
        id: 'rent',
        listingType: LISTING_TYPES.RENT,
        image: earnRent,
        icon: 'calendar',
        title: text.rentTitle,
        description: text.rentDescription,
        action: text.rentAction,
        background: 'bg-[#f2d7d3]',
    },
    {
        id: 'sell',
        listingType: LISTING_TYPES.SELL,
        image: earnSell,
        icon: 'plus',
        title: text.sellTitle,
        description: text.sellDescription,
        action: text.sellAction,
        background: 'bg-[#dce5c9]',
    },
];

const stepIcons = ['upload', 'coins', 'users', 'wallet'];
const benefitIcons = ['shieldCheck', 'tag', 'sliders'];

export default function Earn() {
    return (
        <article className="bg-[#faf7f2] text-[#30251f]">
            <section className="relative isolate overflow-hidden bg-[#f7f0e7]">
                <img
                    src={earnHero}
                    alt=""
                    fetchPriority="high"
                    className="
                        absolute inset-0 -z-20 h-full w-full
                        object-cover object-right opacity-40 lg:opacity-100
                    "
                />

                <div
                    aria-hidden="true"
                    className="
                        absolute inset-0 -z-10 bg-linear-to-r
                        from-[#faf7f2] via-[#faf7f2]/85
                        to-transparent lg:via-[#faf7f2]/45
                    "
                />

                <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
                    <div className="max-w-[650px]">
                        <p
                            className="
                                inline-flex rounded-full bg-[#f2e4ce]
                                px-4 py-2 font-sans text-sm font-semibold
                                uppercase tracking-wide text-[#85520e]
                            "
                        >
                            {text.badge}
                        </p>

                        <h1 className="mt-5 mb-0 text-[clamp(2.5rem,5vw,4.5rem)] font-semibold leading-tight text-[#570b24]">
                            {text.title}
                        </h1>

                        <p className="mt-5 max-w-xl font-sans text-lg leading-relaxed">
                            {text.description}
                        </p>

                        <div className="mt-7 flex flex-wrap gap-3">
                            <Link
                                to={urls.howItWorks}
                                className="
                                    inline-flex items-center gap-2 rounded-xl
                                    bg-[#570b24] px-5 py-3 font-sans font-semibold
                                    text-white no-underline hover:bg-[#760f32]
                                "
                            >
                                {text.startButton}
                                <MarketplaceIcon name="arrow" />
                            </Link>

                            <a
                                href="#earning-steps"
                                className="
                                    inline-flex items-center rounded-xl
                                    border border-solid border-[#570b24]
                                    px-5 py-3 font-sans font-semibold
                                    text-[#570b24] no-underline
                                "
                            >
                                {text.howButton}
                            </a>
                        </div>
                    </div>
                </div>
            </section>

            <section className="mx-auto max-w-[1440px] px-5 py-12 sm:px-8 lg:px-12">
                <h2 className="m-0 text-center text-3xl font-semibold text-[#570b24] sm:text-4xl">
                    {text.waysTitle}
                </h2>

                <div className="mt-7 grid gap-5 md:grid-cols-2">
                    {ways.map(way => (
                        <Link
                            key={way.id}
                            to={urls.listItem}
                            state={{ listingType: way.listingType }}
                            className={`
                                ${way.background} group flex flex-col gap-5
                                rounded-3xl p-4 text-inherit no-underline
                                transition duration-200 hover:-translate-y-1
                                hover:shadow-lg motion-reduce:transform-none
                                motion-reduce:transition-none
                                sm:flex-row sm:items-center
                            `}
                        >
                            <img
                                src={way.image}
                                alt=""
                                loading="lazy"
                                width="640"
                                height="480"
                                className="h-48 w-full rounded-2xl object-cover sm:w-[38%]"
                            />
                            <div className="flex flex-1 items-start gap-4">
                                <span
                                    className="
                                        flex h-14 w-14 shrink-0 items-center
                                        justify-center rounded-xl bg-white/60
                                        text-[#570b24]
                                    "
                                >
                                    <MarketplaceIcon name={way.icon} />
                                </span>

                                <div>
                                    <h3 className="m-0 text-2xl font-semibold text-[#570b24]">
                                        {way.title}
                                    </h3>

                                    <p className="mt-2 font-sans leading-relaxed">
                                        {way.description}
                                    </p>

                                    <span
                                        className="
                                            mt-3 inline-flex items-center gap-2
                                            rounded-full bg-[#570b24] px-4 py-2
                                            font-sans text-sm font-semibold text-white
                                            group-hover:bg-[#760f32]
                                        "
                                    >
                                        {way.action}
                                        <MarketplaceIcon name="arrow" className="h-4 w-4" />
                                    </span>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            </section>

            <section
                id="earning-steps"
                className="mx-auto max-w-[1440px] scroll-mt-6 px-5 pb-16 sm:px-8 lg:px-12"
            >
                <h2 className="m-0 text-center text-3xl font-semibold text-[#570b24] sm:text-4xl">
                    {text.stepsTitle}
                </h2>

                <ol className="mt-8 grid list-none gap-4 p-0 sm:grid-cols-2 lg:grid-cols-4">
                    {text.steps.map((step, index) => (
                        <li
                            key={step.title}
                            className="relative flex items-start gap-4 rounded-2xl bg-[#f6eadc] p-5"
                        >
            <span
                className="
                    absolute -top-3 left-5 flex h-8 w-8 items-center
                    justify-center rounded-full bg-[#ad7a20]
                    font-sans font-bold text-white
                "
            >
                {index + 1}
            </span>

                            <span
                                className="
                    mt-3 flex h-14 w-14 shrink-0 items-center justify-center
                    rounded-xl bg-[#f9e8d1] text-[#570b24]
                "
                            >
                <MarketplaceIcon
                    name={stepIcons[index]}
                    className="h-9 w-9"
                />
            </span>

                            <div className="pt-3">
                                <h3 className="m-0 text-xl font-semibold leading-tight text-[#570b24]">
                                    {step.title}
                                </h3>

                                <p className="mt-2 mb-0 font-sans text-sm leading-relaxed">
                                    {step.description}
                                </p>
                            </div>
                        </li>
                    ))}
                </ol>
                <ul
                    className="
                        mt-6 grid list-none gap-4 rounded-2xl bg-[#f6eadc]
                        px-6 py-5 text-[#570b24] sm:grid-cols-3 sm:gap-0
                    "
                    >
                    {text.benefits.map((benefit, index) => (
                        <li
                            key={benefit}
                            className={`
                                relative flex items-center justify-center gap-3 font-semibold
                                ${index > 0
                                                ? 'sm:before:absolute sm:before:left-0 sm:before:top-1/2 sm:before:h-6 sm:before:w-px sm:before:-translate-y-1/2 sm:before:bg-[#c48a32] sm:before:content-[""]'
                                                : ''}
                            `}
                        >
                            <MarketplaceIcon
                                name={benefitIcons[index]}
                                className="h-8 w-8 text-[#a96814]"
                            />
                            <span>{benefit}</span>
                        </li>
                    ))}
                </ul>
            </section>
        </article>
    );
}
