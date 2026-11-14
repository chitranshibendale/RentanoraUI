import { useId, useState } from 'react';

import MarketplaceIcon from '../MarketplaceIcon.jsx';
import userDisplayStrings from '../../constants/userDisplayStrings.jsx';

export default function FormSection({
                                        icon,
                                        title,
                                        defaultOpen = true,
                                        children,
                                    }) {
    const text = userDisplayStrings.listItem;
    const [isOpen, setIsOpen] = useState(defaultOpen);
    const contentId = useId();

    return (
        <section
            className="
                rounded-2xl border border-solid border-[#ecdcd2]
                bg-[#fffaf6] shadow-[0_2px_10px_rgba(87,11,36,0.04)]
            "
        >
            <h2 className="m-0">
                <button
                    type="button"
                    onClick={() => setIsOpen(open => !open)}
                    aria-expanded={isOpen}
                    aria-controls={contentId}
                    aria-label={
                        isOpen
                            ? text.collapseSection(title)
                            : text.expandSection(title)
                    }
                    className="
                        flex w-full cursor-pointer items-center gap-3
                        border-0 bg-transparent px-5 py-4 text-left
                        sm:px-6
                    "
                >
                    <MarketplaceIcon
                        name={icon}
                        className="h-7 w-7 text-[#570b24]"
                    />

                    <span
                        className="
                            flex-1 font-sans text-xl font-semibold
                            text-[#570b24] sm:text-2xl
                        "
                    >
                        {title}
                    </span>

                    <MarketplaceIcon
                        name={isOpen ? 'chevronUp' : 'chevronDown'}
                        className="h-5 w-5 text-[#570b24]"
                    />
                </button>
            </h2>

            <div
                id={contentId}
                hidden={!isOpen}
                className="px-5 pb-6 sm:px-6"
            >
                {children}
            </div>
        </section>
    );
}