import { useMemo, useState } from 'react';
import { City, State } from 'country-state-city';

import MarketplaceIcon from './MarketplaceIcon.jsx';
import userDisplayStrings from '../constants/userDisplayStrings.jsx';

const MANUAL_CITY_VALUE = '__manual_city__';

export default function CityField({
                                      countryCode,
                                      stateName,
                                      inputClassName,
                                  }) {
    const text = userDisplayStrings.signUp;

    const [selectedCity, setSelectedCity] = useState('');
    const [manualCity, setManualCity] = useState('');

    const isReady = Boolean(countryCode && stateName.trim());

    const cityOptions = useMemo(() => {
        const state = State.getStatesOfCountry(countryCode).find(
            item => item.name === stateName
        );

        if (!state) {
            return [];
        }

        const names = City.getCitiesOfState(
            countryCode,
            state.isoCode
        ).map(city => city.name);

        return [...new Set(names)].sort((first, second) =>
            first.localeCompare(second)
        );
    }, [countryCode, stateName]);

    const hasCityOptions = cityOptions.length > 0;

    const showManualInput =
        isReady &&
        (!hasCityOptions || selectedCity === MANUAL_CITY_VALUE);

    const cityValue = !isReady
        ? ''
        : showManualInput
            ? manualCity
            : selectedCity;

    return (
        <div className="flex min-w-0 flex-col gap-2">
            <label
                htmlFor="signup-city"
                className="font-sans text-sm font-semibold text-[#45301f]"
            >
                {text.cityLabel}
            </label>

            {!isReady || hasCityOptions ? (
                <div className="relative">
                    <select
                        id="signup-city"
                        name="citySelection"
                        autoComplete="address-level2"
                        value={selectedCity}
                        onChange={event =>
                            setSelectedCity(event.target.value)
                        }
                        disabled={!isReady}
                        required
                        className={`${inputClassName} appearance-none cursor-pointer pr-12 disabled:cursor-not-allowed disabled:opacity-60`}
                    >
                        <option value="" disabled>
                            {isReady
                                ? text.cityPlaceholder
                                : text.cityStateHint}
                        </option>

                        {cityOptions.map(city => (
                            <option key={city} value={city}>
                                {city}
                            </option>
                        ))}

                        <option value={MANUAL_CITY_VALUE}>
                            {text.cityOtherOption}
                        </option>
                    </select>

                    <MarketplaceIcon
                        name="chevronDown"
                        className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[#75675c]"
                    />
                </div>
            ) : (
                <input
                    id="signup-city"
                    type="text"
                    autoComplete="address-level2"
                    value={manualCity}
                    onChange={event =>
                        setManualCity(event.target.value)
                    }
                    placeholder={
                        isReady
                            ? text.cityManualPlaceholder
                            : text.cityStateHint
                    }
                    disabled={!isReady}
                    maxLength={50}
                    required
                    className={`${inputClassName} disabled:cursor-not-allowed disabled:opacity-60`}
                />
            )}

            {hasCityOptions && showManualInput && (
                <>
                    <label
                        htmlFor="signup-city-manual"
                        className="sr-only"
                    >
                        {text.cityManualPlaceholder}
                    </label>

                    <input
                        id="signup-city-manual"
                        type="text"
                        autoComplete="address-level2"
                        value={manualCity}
                        onChange={event =>
                            setManualCity(event.target.value)
                        }
                        placeholder={text.cityManualPlaceholder}
                        maxLength={50}
                        required
                        className={inputClassName}
                    />
                </>
            )}

            <input
                type="hidden"
                name="city"
                value={cityValue}
                readOnly
            />
        </div>
    );
}