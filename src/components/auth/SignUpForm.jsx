import { useState } from 'react';
import { State } from 'country-state-city';

import userDisplayStrings from '../../constants/userDisplayStrings.jsx';
import countryOptions from '../../constants/countryOptions.js';
import validatePincode from '../../utils/validatePincode.js';

import MarketplaceIcon from '../MarketplaceIcon.jsx';
import PhoneNumberField from '../PhoneNumberField.jsx';
import CityField from '../CityField.jsx';

const inputClassName = `
    box-border block h-14 w-full min-w-0 shrink-0 rounded-xl
    border border-solid border-[#d9c9bb]
    bg-[#fffdf9] px-4 py-3
    font-sans text-base text-[#30251f]
    placeholder:text-[#8b7d72]
    focus:border-[#570b24]
    focus-visible:outline-2
    focus-visible:outline-offset-2
    focus-visible:outline-[#570b24]
`;

function SignUpField({ id, label, hint, ...inputProps }) {
    const hintId = hint ? `${id}-hint` : undefined;

    return (
        <div className="flex min-w-0 flex-col gap-2">
            <label
                htmlFor={id}
                className="font-sans text-sm font-semibold text-[#45301f]"
            >
                {label}
            </label>

            <input
                {...inputProps}
                id={id}
                aria-describedby={hintId}
                className={inputClassName}
            />

            {hint && (
                <p
                    id={hintId}
                    className="m-0 font-sans text-xs leading-relaxed text-[#75675c]"
                >
                    {hint}
                </p>
            )}
        </div>
    );
}

export default function SignUpForm({ onSignIn }) {
    const text = userDisplayStrings.signUp;

    const [showPassword, setShowPassword] = useState(false);
    const [showFeedback, setShowFeedback] = useState(false);
    const [selectedCountry, setSelectedCountry] = useState('');
    const [selectedState, setSelectedState] = useState('');

    const stateOptions = State.getStatesOfCountry(selectedCountry);

    function validatePostalCode(form) {
        const country = form.elements.namedItem('country').value;
        const pincodeInput = form.elements.namedItem('pincode');
        const value = pincodeInput.value.trim();

        pincodeInput.setCustomValidity(
            value && !validatePincode(country, value)
                ? text.pincodeInvalid
                : ''
        );
    }

    function handleSubmit(event) {
        event.preventDefault();

        const form = event.currentTarget;
        validatePostalCode(form);

        if (!form.reportValidity()) {
            return;
        }

        // Account creation will be connected to the backend later.
        setShowFeedback(true);
    }

    return (
        <>
            <h2
                className="
                    mt-0 mb-8 text-3xl font-semibold
                    leading-tight text-[#570b24] sm:text-4xl
                "
            >
                {text.title}
            </h2>

            <form
                onSubmit={handleSubmit}
                onChange={() => setShowFeedback(false)}
                className="grid gap-5"
            >
                <div className="grid gap-5 sm:grid-cols-3">
                    <SignUpField
                        id="signup-first-name"
                        name="firstName"
                        type="text"
                        autoComplete="given-name"
                        label={text.firstNameLabel}
                        placeholder={text.firstNamePlaceholder}
                        maxLength={100}
                        required
                    />

                    <SignUpField
                        id="signup-middle-name"
                        name="middleName"
                        type="text"
                        autoComplete="additional-name"
                        label={text.middleNameLabel}
                        placeholder={text.middleNamePlaceholder}
                        maxLength={100}
                    />

                    <SignUpField
                        id="signup-last-name"
                        name="lastName"
                        type="text"
                        autoComplete="family-name"
                        label={text.lastNameLabel}
                        placeholder={text.lastNamePlaceholder}
                        maxLength={100}
                        required
                    />
                </div>

                <PhoneNumberField inputClassName={inputClassName} />

                <SignUpField
                    id="signup-email"
                    name="email"
                    type="email"
                    autoComplete="username"
                    autoCapitalize="none"
                    spellCheck={false}
                    label={text.emailLabel}
                    placeholder={text.emailPlaceholder}
                    hint={text.usernameNote}
                    maxLength={254}
                    required
                />

                <div className="flex min-w-0 flex-col gap-2">
                    <label
                        htmlFor="signup-country"
                        className="font-sans text-sm font-semibold text-[#45301f]"
                    >
                        {text.countryLabel}
                    </label>

                    <div className="relative">
                        <select
                            id="signup-country"
                            name="country"
                            autoComplete="country"
                            value={selectedCountry}
                            onChange={event => {
                                setSelectedCountry(event.target.value);
                                setSelectedState('');
                                validatePostalCode(event.currentTarget.form);
                            }}
                            required
                            className={`${inputClassName} appearance-none cursor-pointer pr-12`}
                        >
                            <option value="" disabled>
                                {text.countryPlaceholder}
                            </option>

                            {countryOptions.map(country => (
                                <option
                                    key={country.code}
                                    value={country.code}
                                >
                                    {country.name}
                                </option>
                            ))}
                        </select>

                        <MarketplaceIcon
                            name="chevronDown"
                            className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[#75675c]"
                        />
                    </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                    {selectedCountry && stateOptions.length === 0 ? (
                        <SignUpField
                            id="signup-state"
                            name="state"
                            type="text"
                            autoComplete="address-level1"
                            label={text.stateLabel}
                            placeholder={text.stateManualPlaceholder}
                            value={selectedState}
                            onChange={event =>
                                setSelectedState(event.target.value)
                            }
                            maxLength={50}
                            required
                        />
                    ) : (
                        <div className="flex min-w-0 flex-col gap-2">
                            <label
                                htmlFor="signup-state"
                                className="font-sans text-sm font-semibold text-[#45301f]"
                            >
                                {text.stateLabel}
                            </label>

                            <div className="relative">
                                <select
                                    id="signup-state"
                                    name="state"
                                    autoComplete="address-level1"
                                    value={selectedState}
                                    onChange={event =>
                                        setSelectedState(event.target.value)
                                    }
                                    disabled={!selectedCountry}
                                    required
                                    className={`${inputClassName} appearance-none cursor-pointer pr-12 disabled:cursor-not-allowed disabled:opacity-60`}
                                >
                                    <option value="" disabled>
                                        {selectedCountry
                                            ? text.statePlaceholder
                                            : text.stateCountryHint}
                                    </option>

                                    {stateOptions.map(state => (
                                        <option
                                            key={state.isoCode}
                                            value={state.name}
                                        >
                                            {state.name}
                                        </option>
                                    ))}
                                </select>

                                <MarketplaceIcon
                                    name="chevronDown"
                                    className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[#75675c]"
                                />
                            </div>
                        </div>
                    )}

                    <CityField
                        key={JSON.stringify([
                            selectedCountry,
                            selectedState,
                        ])}
                        countryCode={selectedCountry}
                        stateName={selectedState}
                        inputClassName={inputClassName}
                    />

                    <SignUpField
                        id="signup-pincode"
                        name="pincode"
                        type="text"
                        autoComplete="postal-code"
                        label={text.pincodeLabel}
                        placeholder={text.pincodePlaceholder}
                        maxLength={16}
                        onInput={event =>
                            validatePostalCode(event.currentTarget.form)
                        }
                        onBlur={event =>
                            validatePostalCode(event.currentTarget.form)
                        }
                        required
                    />
                </div>

                <div className="flex min-w-0 flex-col gap-2">
                    <label
                        htmlFor="signup-password"
                        className="font-sans text-sm font-semibold text-[#45301f]"
                    >
                        {text.passwordLabel}
                    </label>

                    <div className="relative">
                        <input
                            id="signup-password"
                            name="password"
                            type={showPassword ? 'text' : 'password'}
                            autoComplete="new-password"
                            placeholder={text.passwordPlaceholder}
                            required
                            className={`${inputClassName} pr-32`}
                        />

                        <button
                            type="button"
                            onClick={() =>
                                setShowPassword(value => !value)
                            }
                            aria-controls="signup-password"
                            aria-pressed={showPassword}
                            className="
                                absolute top-1/2 right-3
                                -translate-y-1/2 cursor-pointer
                                rounded-md border-0 bg-transparent
                                px-2 py-2 font-sans text-xs
                                font-semibold text-[#570b24]
                            "
                        >
                            {showPassword
                                ? text.hidePassword
                                : text.showPassword}
                        </button>
                    </div>
                </div>

                <button
                    type="submit"
                    className="
                        mt-2 w-full cursor-pointer rounded-xl
                        border-0 bg-[#570b24] px-6 py-4
                        font-sans text-base font-semibold text-white
                        transition-colors hover:bg-[#760f32]
                    "
                >
                    {text.submit}
                </button>

                {showFeedback && (
                    <p
                        role="status"
                        className="
                            m-0 rounded-xl bg-[#f2e8da]
                            px-4 py-3 font-sans text-sm
                            leading-relaxed text-[#62554d]
                        "
                    >
                        {text.signupUnavailable}
                    </p>
                )}

                <p
                    className="
                        m-0 text-center font-sans text-sm
                        leading-relaxed text-[#62554d]
                    "
                >
                    {text.alreadyHaveAccount}{' '}

                    <button
                        type="button"
                        onClick={onSignIn}
                        className="
                            cursor-pointer border-0 bg-transparent
                            p-0 font-sans text-sm font-semibold
                            text-[#570b24] underline underline-offset-4
                        "
                    >
                        {text.signIn}
                    </button>
                </p>
            </form>
        </>
    );
}