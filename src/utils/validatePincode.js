import postalCodes from 'postal-codes-js';

export default function validatePincode(countryCode, pincode) {
    const value = String(pincode ?? '').trim();

    if (!countryCode || !value) {
        return false;
    }

    return postalCodes.validate(countryCode, value) === true;
}