import { Link } from 'react-router-dom';

import MarketplaceIcon from '../MarketplaceIcon.jsx';
import userDisplayStrings from '../../constants/userDisplayStrings.jsx';
import urls from '../../constants/urls.js';
import { categoryUrl } from '../../data/rentalCatalog.js';

const text = userDisplayStrings.home;

const actions = [
    {
        id: 'shop',
        icon: 'shoppingBag',
        to: categoryUrl('clothing'),
        background: 'bg-[#fbebd9]',
        ...text.actions.shop,
    },
    {
        id: 'rent',
        icon: 'calendar',
        to: urls.categories,
        background: 'bg-[#f8dcdc]',
        ...text.actions.rent,
    },
    {
        id: 'list',
        icon: 'store',
        to: urls.earn,
        background: 'bg-[#eee3f1]',
        ...text.actions.list,
    },
];

export default function HomeShopActions() {
    return (
        <nav
            aria-label={text.actionsLabel}
            className="mx-auto max-w-[1440px] px-5 pt-6 sm:px-8 lg:px-12"
        >
            <ul className="m-0 grid list-none gap-4 p-0 lg:grid-cols-3 lg:gap-6">
                {actions.map(action => (
                    <li key={action.id}>
                        <Link
                            to={action.to}
                            className={`
                                ${action.background} flex items-center gap-4
                                rounded-2xl px-5 py-4 text-inherit no-underline
                                transition duration-200 hover:-translate-y-0.5
                                hover:shadow-md motion-reduce:transform-none
                                sm:px-7 sm:py-5
                            `}
                        >
                            <MarketplaceIcon
                                name={action.icon}
                                className="h-11 w-11 text-[#570b24] sm:h-12 sm:w-12"
                            />

                            <span className="min-w-0 flex-1">
                                <span className="block text-2xl font-semibold leading-tight text-[#570b24] sm:text-[1.75rem]">
                                    {action.title}
                                </span>
                                <span className="mt-1 block font-sans text-sm text-[#30251f] sm:text-base">
                                    {action.description}
                                </span>
                            </span>

                            <MarketplaceIcon name="chevronRight" className="h-6 w-6 text-[#30251f]" />
                        </Link>
                    </li>
                ))}
            </ul>
        </nav>
    );
}
