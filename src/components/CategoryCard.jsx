import { Link } from 'react-router-dom';

import MarketplaceIcon from './MarketplaceIcon.jsx';

export default function CategoryCard({ category, image, to }) {
    return (
        <Link
            to={to}
            className="
                group flex h-full flex-col overflow-hidden rounded-2xl
                border border-solid border-[#e3d5c4]
                bg-[#fffaf3] text-[#570b24] no-underline
                shadow-sm transition duration-200
                hover:-translate-y-1 hover:shadow-lg
                motion-reduce:transform-none
                motion-reduce:transition-none
            "
        >
            <div className="aspect-[4/3] overflow-hidden bg-[#eee4d8]">
                <div
                    role="img"
                    aria-label={category.imageAlt}
                    className="
                        h-full w-full bg-no-repeat
                        transition-transform duration-300
                        group-hover:scale-105
                        motion-reduce:transform-none
                        motion-reduce:transition-none
                    "
                    style={{
                        backgroundImage: `url(${image})`,
                        backgroundSize: '400% 200%',
                        backgroundPosition: category.imagePosition,
                    }}
                />
            </div>

            <div
                className="
                    flex min-h-28 flex-1 items-center justify-between
                    gap-3 px-4 py-4 lg:px-5
                "
            >
                <h3
                    className="
                        m-0 min-w-0 wrap-break-word text-base font-semibold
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