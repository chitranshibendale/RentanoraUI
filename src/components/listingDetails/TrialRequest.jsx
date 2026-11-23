import { Link } from 'react-router-dom';

import MarketplaceIcon from '../MarketplaceIcon.jsx';
import { useAuth } from '../../context/AuthContext.jsx';
import { SITE_URL } from '../../constants/pageSeo.js';
import userDisplayStrings from '../../constants/userDisplayStrings.jsx';
import urls, { listingDetailsUrl } from '../../constants/urls.js';
import { fullName } from '../../utils/userName.js';

const buttonClass = `
    inline-flex min-w-[60%] items-center justify-center gap-3 rounded-full border-0
    bg-[#6e1a1a] px-8 py-3.5 font-sans text-lg font-semibold text-white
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
                grid justify-items-center gap-3 rounded-3xl
                border-2 border-solid border-[#f2c4c4] bg-[#fcecea]
                px-6 py-8 text-center
            "
        >
            <h2
                id="trial-request-title"
                className="m-0 text-[clamp(1.8rem,3vw,2.4rem)] font-semibold leading-tight text-[#6e1a1a]"
            >
                {text.title}
            </h2>

            <p className="m-0 max-w-md font-sans text-lg leading-snug text-[#30251f]">
                {text.description}
            </p>

            {whatsappUrl ? (
                <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${buttonClass} mt-3`}
                >
                    {text.button}
                    <MarketplaceIcon name="arrow" className="h-5 w-5" />
                </a>
            ) : (
                <Link
                    to={urls.signIn}
                    state={{ from: listingPath }}
                    className={`${buttonClass} mt-3`}
                >
                    {text.button}
                    <MarketplaceIcon name="arrow" className="h-5 w-5" />
                </Link>
            )}
        </section>
    );
}
