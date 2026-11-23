import MarketplaceIcon from '../MarketplaceIcon.jsx';

const controlClassName = `
    box-border block h-12 w-full min-w-0 rounded-xl
    border border-solid bg-[#fffdf9] px-4
    font-sans text-sm text-[#30251f]
    placeholder:text-[#8b7d72]
    focus:border-[#570b24]
    focus-visible:outline-2 focus-visible:outline-offset-2
    focus-visible:outline-[#570b24]
`;

function borderClass(error) {
    return error ? 'border-[#b3261e]' : 'border-[#d9c9bb]';
}

function FieldLabel({ id, label, required, help }) {
    return (
        <span className="flex items-center gap-1.5">
            <label
                htmlFor={id}
                className="font-sans text-sm font-semibold text-[#30251f]"
            >
                {label}
                {required && (
                    <span aria-hidden="true" className="text-[#b3261e]">
                        {' '}*
                    </span>
                )}
            </label>

            {help && (
                <span
                    title={help}
                    aria-label={help}
                    role="img"
                    className="inline-flex cursor-help text-[#570b24]"
                >
                    <MarketplaceIcon name="info" className="h-4 w-4" />
                </span>
            )}
        </span>
    );
}

function FieldError({ id, error }) {
    if (!error) {
        return null;
    }

    return (
        <p id={id} className="m-0 font-sans text-xs text-[#b3261e]">
            {error}
        </p>
    );
}

export function SelectField({
                                id,
                                label,
                                placeholder,
                                options,
                                value,
                                onChange,
                                required = false,
                                help,
                                error,
                            }) {
    const errorId = `${id}-error`;

    return (
        <div className="flex min-w-0 flex-col gap-2">
            <FieldLabel id={id} label={label} required={required} help={help} />

            <div className="relative">
                <select
                    id={id}
                    value={value}
                    onChange={event => onChange(event.target.value)}
                    required={required}
                    aria-invalid={Boolean(error)}
                    aria-describedby={error ? errorId : undefined}
                    className={`
                        ${controlClassName} ${borderClass(error)}
                        cursor-pointer appearance-none pr-11
                        ${value ? '' : 'text-[#8b7d72]'}
                    `}
                >
                    <option value="" disabled>
                        {placeholder}
                    </option>

                    {options.map(option => (
                        <option key={option.value} value={option.value}>
                            {option.label}
                        </option>
                    ))}
                </select>

                <MarketplaceIcon
                    name="chevronDown"
                    className="
                        pointer-events-none absolute right-4 top-1/2
                        h-5 w-5 -translate-y-1/2 text-[#45301f]
                    "
                />
            </div>

            <FieldError id={errorId} error={error} />
        </div>
    );
}

export function TextField({
                              id,
                              label,
                              placeholder,
                              value,
                              onChange,
                              required = false,
                              help,
                              hint,
                              error,
                              prefix,
                              inputMode,
                              maxLength,
                          }) {
    const errorId = `${id}-error`;
    const hintId = `${id}-hint`;
    const showHint = Boolean(hint) && !error;

    return (
        <div className="flex min-w-0 flex-col gap-2">
            <FieldLabel id={id} label={label} required={required} help={help} />

            <div className="relative">
                {prefix && (
                    <span
                        aria-hidden="true"
                        className="
                            pointer-events-none absolute left-4 top-1/2
                            -translate-y-1/2 font-sans text-base
                            font-semibold text-[#30251f]
                        "
                    >
                        {prefix}
                    </span>
                )}

                <input
                    id={id}
                    type="text"
                    value={value}
                    onChange={event => onChange(event.target.value)}
                    placeholder={placeholder}
                    required={required}
                    inputMode={inputMode}
                    maxLength={maxLength}
                    aria-invalid={Boolean(error)}
                    aria-describedby={error ? errorId : showHint ? hintId : undefined}
                    className={`
                        ${controlClassName} ${borderClass(error)}
                        ${prefix ? 'pl-11' : ''}
                    `}
                />
            </div>

            {showHint && (
                <p id={hintId} className="m-0 font-sans text-sm text-[#62554d]">
                    {hint}
                </p>
            )}

            <FieldError id={errorId} error={error} />
        </div>
    );
}