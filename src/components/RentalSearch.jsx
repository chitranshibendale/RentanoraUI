import { useNavigate } from 'react-router-dom';

import userDisplayStrings from '../constants/userDisplayStrings.jsx';
import { SEARCH_PARAMS } from '../constants/marketplaceConstants.js';
import urls from '../constants/urls.js';
import MarketplaceIcon from './MarketplaceIcon.jsx';

export default function RentalSearch({
                                         query = '',
                                         location = '',
                                         category = '',
                                     }) {
    const navigate = useNavigate();
    const text = userDisplayStrings.home.search;

    function handleSubmit(event) {
        event.preventDefault();

        const form = new FormData(event.currentTarget);
        const params = new URLSearchParams();

        for (const name of Object.values(SEARCH_PARAMS)) {
            const value = String(form.get(name) ?? '').trim();

            if (value) {
                params.set(name, value);
            }
        }

        const search = params.toString();

        navigate(
            search
                ? `${urls.browse}?${search}`
                : urls.browse,
        );
    }

    return (
        <form
            role="search"
            aria-label={text.label}
            onSubmit={handleSubmit}
            className="
                grid gap-2 rounded-2xl
                border border-solid border-[#d9c9bb]
                bg-white p-2 font-sans shadow-lg
                sm:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)_auto]
            "
        >
            <label
                className="
                    flex min-w-0 items-center gap-3
                    px-3 py-2 text-[#570b24]
                "
            >
                <MarketplaceIcon name="search" />

                <span className="sr-only">
                    {text.placeholder}
                </span>

                <input
                    type="search"
                    name={SEARCH_PARAMS.query}
                    defaultValue={query}
                    placeholder={text.placeholder}
                    maxLength={120}
                    className="
                        min-w-0 w-full border-0 bg-transparent
                        py-2 font-sans text-sm text-[#30251f]
                    "
                />
            </label>

            <label
                className="
                    flex min-w-0 items-center gap-3
                    border-0 border-t border-solid border-[#e8ded2]
                    px-3 py-2 text-[#570b24]
                    sm:border-t-0 sm:border-l
                "
            >
                <MarketplaceIcon name="pin" />

                <span className="sr-only">
                    {text.locationLabel}
                </span>

                <input
                    type="text"
                    name={SEARCH_PARAMS.location}
                    defaultValue={location}
                    placeholder={text.locationPlaceholder}
                    maxLength={80}
                    className="
                        min-w-0 w-full border-0 bg-transparent
                        py-2 font-sans text-sm text-[#30251f]
                    "
                />
            </label>

            {category && (
                <input
                    type="hidden"
                    name={SEARCH_PARAMS.category}
                    value={category}
                />
            )}

            <button
                type="submit"
                className="
                    cursor-pointer rounded-xl border-0
                    bg-[#570b24] px-7 py-4
                    font-sans text-base font-semibold text-white
                    transition-colors hover:bg-[#760f32]
                "
            >
                {text.submit}
            </button>
        </form>
    );
}