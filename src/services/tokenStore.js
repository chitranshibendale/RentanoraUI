import {
    AUTH_ERROR_MESSAGES,
    AUTH_STORAGE_KEY,
} from '../constants/apiConstants.js';

let { accessToken, expiresAt } = readStoredSession();

function readStoredSession() {
    try {
        const stored = JSON.parse(sessionStorage.getItem(AUTH_STORAGE_KEY));

        if (
            typeof stored?.accessToken === 'string' &&
            Number.isFinite(stored.expiresAt) &&
            stored.expiresAt > Date.now()
        ) {
            return stored;
        }
    } catch {
        // Storage is unavailable (private mode or server-side pre-rendering).
    }

    return { accessToken: null, expiresAt: 0 };
}

function writeStoredSession() {
    try {
        if (accessToken === null) {
            sessionStorage.removeItem(AUTH_STORAGE_KEY);
        } else {
            sessionStorage.setItem(
                AUTH_STORAGE_KEY,
                JSON.stringify({ accessToken, expiresAt }),
            );
        }
    } catch {
        // Storage is unavailable; the session stays in memory for this page only.
    }
}

export function clearAccessToken() {
    accessToken = null;
    expiresAt = 0;
    writeStoredSession();
}

export function getAccessToken() {
    if (accessToken !== null && Date.now() >= expiresAt) {
        clearAccessToken();
    }

    return accessToken;
}

export function setAccessToken(token, expiresIn) {
    const validToken =
        typeof token === 'string' && token.trim().length > 0;

    const validExpiry =
        Number.isFinite(expiresIn) && expiresIn > 0;

    if (!validToken || !validExpiry) {
        clearAccessToken();
        throw new Error(AUTH_ERROR_MESSAGES.INVALID_LOGIN_RESPONSE);
    }

    accessToken = token;
    expiresAt = Date.now() + expiresIn * 1000;
    writeStoredSession();
}
