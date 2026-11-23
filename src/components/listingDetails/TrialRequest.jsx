import { Link } from 'react-router-dom';

import MarketplaceIcon from '../MarketplaceIcon.jsx';
import { useAuth } from '../../context/AuthContext.jsx';
import { SITE_URL } from '../../constants/pageSeo.js';
import userDisplayStrings from '../../constants/userDisplayStrings.jsx';
import urls, { listingDetailsUrl } from '../../constants/urls.js';
import { fullName } from '../../utils/userName.js';

const buttonClass = `
    inline-flex items-center justify-center gap-2 rounded-xl border-0
    bg-[#6e1a1a] px-6 py-3 font-sans text-base font-semibold text-white
    no-underline transition-colors hover:bg-[#570b24]
`;

/**
 * "Want to Try It First?": lets a signed-in customer ask on WhatsApp to try
 * the outfit before renting. Signed-out visitors are sent to sign in first,
 * so the request always carries their name.
 */
export default function TrialRequest({ listing }) {
    const text = userDisplayStrings.listingDetails.trial;
    const { user } = useAuth();
    const listingPath = listingDetailsUrl(listing.listingId);

    const whatsappUrl = user
        ? `${urls.whatsapp}?text=${encodeURIComponent(text.whatsappMessage({
            name: fullName(user) || user.email,
            title: listing.title,
            link: new URL(listingPath, SITE_URL).href,
        }))}`
        : null;

    return (
        <section
            aria-labelledby="trial-request-title"
            className="
                relative grid justify-items-center gap-3 overflow-hidden rounded-3xl
                border border-solid border-[#f1cfd2]
                bg-linear-to-br from-[#fdeeee] via-[#fbe7e8] to-[#fdf3f1]
                px-6 py-7 text-center
            "
        >
            <span
                aria-hidden="true"
                className="absolute top-6 right-8 flex rotate-12 gap-1.5"
            >
                <span className="block h-4 w-0.5 rounded-full bg-[#e07a86]" />
                <span className="block h-4 w-0.5 -rotate-45 rounded-full bg-[#e07a86]" />
            </span>

            <MarketplaceIcon name="hanger" className="h-11 w-11 text-[#570b24]" />

            <h2
                id="trial-request-title"
                className="m-0 text-[clamp(1.6rem,2.6vw,2.1rem)] font-semibold leading-tight text-[#570b24]"
            >
                {text.title}
            </h2>

            <p className="m-0 max-w-md font-sans text-base leading-relaxed text-[#30251f]">
                {text.description}
            </p>

            {whatsappUrl ? (
                <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${buttonClass} mt-2`}
                >
                    {text.button}
                    <MarketplaceIcon name="arrow" className="h-5 w-5" />
                </a>
            ) : (
                <Link
                    to={urls.signIn}
                    state={{ from: listingPath }}
                    className={`${buttonClass} mt-2`}
                >
                    {text.button}
                    <MarketplaceIcon name="arrow" className="h-5 w-5" />
                </Link>
            )}
        </section>
    );
}
