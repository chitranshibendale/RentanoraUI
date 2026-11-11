import { useState } from 'react';
import MarketplaceIcon from './MarketplaceIcon.jsx';

import countryOptions, {
    DEFAULT_PHONE_COUNTRY,
} from '../constants/countryOptions.js';

import userDisplayStrings from '../constants/userDisplayStrings.jsx';

export default function PhoneNumberField({inputClassName, onPhoneChange, verificationAction}) {
    const text = userDisplayStrings.signUp;

    const [phoneCountry, setPhoneCountry] = useState(
        DEFAULT_PHONE_COUNTRY
    );

    const [nationalNumber, setNationalNumber] = useState('');

    const selectedCountry = countryOptions.find(
        country => country.code === phoneCountry
    );

    const dialCode = selectedCountry.dialCode;
    const maxNationalLength = 15 - (dialCode.length - 1);

    const fullNumber = nationalNumber
        ? `${dialCode}${nationalNumber}`
        : '';

    return (
        <div className="flex min-w-0 flex-col gap-2">
            <label
                htmlFor="signup-phone"
                className="font-sans text-sm font-semibold text-[#45301f]"
            >
                {text.phoneLabel}
            </label>

            <div
                className="
                    grid grid-cols-[6.5rem_minmax(0,1fr)]
                    items-start gap-3
                "
            >
                <div className="relative min-w-0">
                    <label
                        htmlFor="signup-phone-country"
                        className="sr-only"
                    >
                        {text.phoneCountryCodeLabel}
                    </label>

                    <select
                        id="signup-phone-country"
                        name="phoneCountry"
                        autoComplete="tel-country-code"
                        value={phoneCountry}
                        onChange={event => {
                            const countryCode = event.target.value;

                            const country = countryOptions.find(
                                item => item.code === countryCode
                            );

                            setPhoneCountry(countryCode);

                            onPhoneChange?.(
                                nationalNumber
                                    ? `${country.dialCode}${nationalNumber}`
                                    : ''
                            );
                        }}
                        aria-describedby="signup-phone-hint"
                        className={`${inputClassName} appearance-none cursor-pointer pr-10`}
                        required
                    >
                        {countryOptions.filter(country => country.dialCode).map(country => (
                            <option
                                key={country.code}
                                value={country.code}
                                aria-label={`${country.name} (${country.dialCode})`}
                            >
                                {country.code === phoneCountry
                                    ? country.dialCode
                                    : `${country.dialCode} (${country.name})`}
                            </option>
                        ))}
                    </select>

                    <MarketplaceIcon
                        name="chevronDown"
                        className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#75675c]"
                    />
                </div>

                <div className="flex min-w-0 items-start gap-2">
                    <input
                        id="signup-phone"
                        name="nationalPhone"
                        type="tel"
                        inputMode="numeric"
                        autoComplete="tel-national"
                        value={nationalNumber}
                        onChange={event => {
                            const digits = event.target.value.replace(/\D/g, '');

                            setNationalNumber(digits);

                            onPhoneChange?.(
                                digits ? `${dialCode}${digits}` : ''
                            );
                        }}
                        placeholder={text.phonePlaceholder}
                        aria-describedby="signup-phone-hint"
                        maxLength={maxNationalLength}
                        pattern={`[0-9]{1,${maxNationalLength}}`}
                        className={`${inputClassName} flex-1`}
                        required
                    />

                    {verificationAction && (
                        <div className="shrink-0">
                            {verificationAction}
                        </div>
                    )}
                </div>
            </div>

            <input
                type="hidden"
                name="phone"
                value={fullNumber}
                readOnly
            />

            <p
                id="signup-phone-hint"
                className="
                    m-0 font-sans text-xs
                    leading-relaxed text-[#75675c]
                "
            >
                {text.phoneHint}
            </p>
        </div>
    );
}