/**
 * Full name from the sign-up name parts, skipping any that are empty.
 */
export function fullName(user) {
    return [user?.firstName, user?.middleName, user?.lastName]
        .filter(part => part?.trim())
        .join(' ');
}

/**
 * Two-letter initials for the account button, e.g. Chitranshi Bendale -> CB.
 * Falls back to the first letter of the email when names are missing.
 */
export function initials(user) {
    const letters = [user?.firstName, user?.lastName]
        .map(part => part?.trim()?.charAt(0) ?? '')
        .join('');

    return (letters || user?.email?.charAt(0) || '?').toUpperCase();
}
