import { Link } from 'react-router-dom';

import MarketplaceIcon from './MarketplaceIcon.jsx';

export default function CategoryCard({ category, to }) {
    return (
        <Link
            to={to}
            className="
                group flex h-full flex-col overflow-hidden rounded-2xl
                border border-solid border-[#e3d5c4]
                bg-[#fffaf3] text-[#570b24] no-underline shadow-sm
                transition duration-200 hover:-translate-y-1 hover:shadow-lg
                motion-reduce:transform-none motion-reduce:transition-none
            "
        >
            <div
                className="
                    relative aspect-[4/3] shrink-0
                    overflow-hidden bg-[#eee4d8]
                "
            >
                <img
                    src={category.image}
                    alt={category.imageAlt}
                    width="512"
                    height="384"
                    loading="lazy"
                    decoding="async"
                    className="
                        block h-full w-full object-cover
                        transition-transform duration-300
                        group-hover:scale-105
                        motion-reduce:transform-none
                        motion-reduce:transition-none
                    "
                />
            </div>

            <div
                className="
                    flex min-h-28 flex-1 items-center
                    justify-between gap-3
                    px-4 py-4 lg:px-5
                "
            >
                <h3
                    className="
                        m-0 min-w-0 wrap-break-word
                        text-base font-semibold
                        leading-snug lg:text-lg
                    "
                >
                    {category.title}
                </h3>

                <MarketplaceIcon
                    name="arrow"
                    className="
                        text-[#a16c0d] transition-transform
                        group-hover:translate-x-1
                        motion-reduce:transform-none
                    "
                />
            </div>
        </Link>
    );
}
