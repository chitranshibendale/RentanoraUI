import { useId } from 'react';

import MarketplaceIcon from '../MarketplaceIcon.jsx';

export default function CategoryPicker({
                                           question,
                                           categories,
                                           value,
                                           onChange,
                                       }) {
    const groupName = useId();
    const questionId = `${groupName}-question`;

    return (
        <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:gap-6">
            <p
                id={questionId}
                className="
                    m-0 shrink-0 pt-2 font-sans text-base
                    font-semibold text-[#30251f] lg:w-52
                "
            >
                {question}
                <span aria-hidden="true" className="text-[#b3261e]"> *</span>
            </p>

            <div
                role="radiogroup"
                aria-labelledby={questionId}
                className="
                    grid flex-1 grid-cols-4 gap-2
                    sm:gap-3 lg:grid-cols-8
                "
            >
                {categories.map(category => {
                    const isSelected = category.value === value;

                    return (
                        <label
                            key={category.value}
                            className={`
                                flex min-h-24 cursor-pointer flex-col
                                items-center justify-center gap-2
                                rounded-xl border border-solid px-1 py-3
                                text-center font-sans text-xs leading-tight
                                transition-colors sm:text-sm
                                has-[:focus-visible]:outline-2
                                has-[:focus-visible]:outline-offset-2
                                has-[:focus-visible]:outline-[#570b24]
                                ${isSelected
                                ? 'border-[#570b24] bg-[#f8e9e6] font-semibold text-[#570b24]'
                                : 'border-[#e3d5c4] bg-[#fffdf9] text-[#30251f] hover:border-[#c9a99c]'}
                            `}
                        >
                            <input
                                type="radio"
                                name={groupName}
                                value={category.value}
                                checked={isSelected}
                                onChange={() => onChange(category.value)}
                                className="sr-only"
                            />

                            <MarketplaceIcon
                                name={category.icon}
                                className="h-7 w-7 text-[#570b24]"
                            />

                            {category.label}
                        </label>
                    );
                })}
            </div>
        </div>
    );
}