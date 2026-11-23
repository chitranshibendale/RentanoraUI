import { Link } from 'react-router-dom';

import { useAuth } from '../../context/AuthContext.jsx';
import { SITE_URL } from '../../constants/pageSeo.js';
import userDisplayStrings from '../../constants/userDisplayStrings.jsx';
import urls, { listingDetailsUrl } from '../../constants/urls.js';

const buttonClass = `
    inline-flex w-full items-center justify-center gap-2 rounded-2xl
    border-2 border-solid border-[#b8860b] bg-[#fdf3d1] px-4 py-4
    font-sans text-base font-semibold text-[#570b24] no-underline
    transition-colors hover:bg-[#fbe9a8] sm:px-6 sm:text-lg
`;

/**
 * "Request a Trial": opens WhatsApp with the outfit's title and link so the
 * customer can try it before renting. Signed-out visitors sign in first.
 */
export default function TrialRequestButton({ listing }) {
    const text = userDisplayStrings.listingDetails.trial;
    const { user } = useAuth();
    const listingPath = listingDetailsUrl(listing.listingId);

    if (!user) {
        return (
            <Link to={urls.signIn} state={{ from: listingPath }} className={buttonClass}>
                {text.button}
            </Link>
        );
    }

    const message = text.whatsappMessage({
        title: listing.title,
        link: new URL(listingPath, SITE_URL).href,
    });

    return (
        <a
            href={`${urls.whatsapp}?text=${encodeURIComponent(message)}`}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonClass}
        >
            {text.button}
        </a>
    );
}
