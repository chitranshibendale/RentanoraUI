const COUNTRY_PHONE_RULES = Object.freeze({
    '+91': /^[6-9][0-9]{9}$/,
});

const GENERIC_NATIONAL_NUMBER = /^[1-9][0-9]{5,13}$/;

/**
 * Checks that a phone number in E.164 form (for example +919876543210)
 * looks like a real number. Indian numbers must be 10-digit mobiles.
 */
export default function validatePhoneNumber(dialCode, nationalNumber) {
    const digits = String(nationalNumber ?? '');
    const rule = COUNTRY_PHONE_RULES[dialCode] ?? GENERIC_NATIONAL_NUMBER;

    return Boolean(dialCode) && rule.test(digits) && dialCode.length - 1 + digits.length <= 15;
}
