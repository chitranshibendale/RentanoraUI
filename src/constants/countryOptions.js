import { Country } from 'country-state-city';

export const DEFAULT_PHONE_COUNTRY = 'IN';

const countryOptions = Country.getAllCountries()
    .map(country => {
        const prefix = String(country.phonecode)
            .split('-')[0]
            .replace(/\D/g, '');

        const callingCode =
            prefix.length === 4 && prefix.startsWith('1')
                ? '1'
                : prefix;

        const dialCode = /^[1-9][0-9]{0,2}$/.test(callingCode)
            ? `+${callingCode}`
            : '';

        return {
            code: country.isoCode,
            name: country.name,
            dialCode,
        };
    })
    .sort((first, second) =>
        first.name.localeCompare(second.name, 'en')
    );

export default countryOptions;