import { Link } from 'react-router-dom';

import MarketplaceIcon from '../MarketplaceIcon.jsx';
import userDisplayStrings from '../../constants/userDisplayStrings.jsx';
import { categoryUrl } from '../../data/rentalCatalog.js';
import completeLookImage from '../../assets/complete-look.webp';

const text = userDisplayStrings.home.completeLook;

export default function CompleteLookBanner() {
    return (
        <section
            aria-labelledby="complete-look-title"
            className="mx-auto max-w-[1440px] px-5 pt-6 sm:px-8 lg:px-12"
        >
            <div
                className="
                    relative isolate overflow-hidden rounded-3xl
                    bg-linear-to-r from-[#7c4a2d] via-[#a06d4b] to-[#c39a76]
                "
            >
                <img
                    src={completeLookImage}
                    alt={text.imageAlt}
                    width="1044"
                    height="320"
                    loading="lazy"
                    className="
                        block h-auto w-full
                        xl:absolute xl:right-0 xl:bottom-0 xl:-z-10
                        xl:h-[255px] xl:w-auto xl:max-w-none 2xl:h-[330px]
                        xl:[mask-image:linear-gradient(to_right,transparent,black_14%),linear-gradient(to_bottom,transparent,black_12%)]
                        xl:[mask-composite:intersect]
                    "
                />

                <div className="px-7 py-8 sm:px-10 xl:max-w-[520px] xl:py-11 xl:pl-14">
                    <h2
                        id="complete-look-title"
                        className="m-0 text-[clamp(2.2rem,3.4vw,3.2rem)] font-semibold leading-[1.05] text-white"
                    >
                        {text.title}
                        <span className="block whitespace-nowrap">{text.titleSecondLine}</span>
                    </h2>

                    <div aria-hidden="true" className="mt-3 h-1 w-28 rounded-full bg-[#e0a54a]" />

                    <p className="mt-5 mb-0 max-w-[21rem] font-sans text-lg leading-relaxed text-white/95">
                        {text.description}
                    </p>

                    <Link
                        to={categoryUrl('clothing')}
                        className="
                            mt-6 inline-flex items-center gap-2 rounded-full
                            bg-[#fffaf5] px-7 py-3.5 font-sans text-lg font-semibold
                            text-[#30251f] no-underline transition-colors hover:bg-white
                        "
                    >
                        {text.button}
                        <MarketplaceIcon name="arrow" className="h-5 w-5" />
                    </Link>
                </div>
            </div>
        </section>
    );
}
