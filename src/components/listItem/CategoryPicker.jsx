import { useId } from 'react';

import MarketplaceIcon from '../MarketplaceIcon.jsx';

export default function CategoryPicker({
                                           question,
                                           categories,
                                           value,
                                           onChange,
                                           comingSoonLabel,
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
                    const isDisabled = !category.supported;

                    return (
                        <label
                            key={category.value}
                            className={`
                                relative flex min-h-24 flex-col items-center
                                justify-center gap-2 rounded-xl border
                                border-solid px-1 py-3 text-center font-sans
                                text-xs leading-tight transition-colors sm:text-sm
                                has-[:focus-visible]:outline-2
                                has-[:focus-visible]:outline-offset-2
                                has-[:focus-visible]:outline-[#570b24]
                                ${isDisabled
                                ? 'cursor-not-allowed border-[#eadfd6] bg-[#f7f1ec] text-[#9b8b7f]'
                                : isSelected
                                    ? 'cursor-pointer border-[#570b24] bg-[#f8e9e6] font-semibold text-[#570b24]'
                                    : 'cursor-pointer border-[#e3d5c4] bg-[#fffdf9] text-[#30251f] hover:border-[#c9a99c]'}
                            `}
                        >
                            <input
                                type="radio"
                                name={groupName}
                                value={category.value}
                                checked={isSelected}
                                disabled={isDisabled}
                                onChange={() => onChange(category.value)}
                                className="sr-only"
                            />

                            <MarketplaceIcon
                                name={category.icon}
                                className={`h-7 w-7 ${isDisabled ? 'text-[#b8a598]' : 'text-[#570b24]'}`}
                            />

                            {category.label}

                            {isDisabled && (
                                <span
                                    className="
                                        absolute -top-2.5 left-1/2 -translate-x-1/2
                                        whitespace-nowrap rounded-full bg-[#570b24]
                                        px-2 py-0.5 text-[10px] font-semibold
                                        text-white shadow-sm sm:text-[11px]
                                    "
                                >
                                    {comingSoonLabel}
                                </span>
                            )}
                        </label>
                    );
                })}
            </div>
        </div>
    );
}