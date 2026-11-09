import { AUTH_ERROR_MESSAGES } from '../constants/apiConstants.js';

let accessToken = null;
let expiresAt = 0;

export function clearAccessToken() {
    accessToken = null;
    expiresAt = 0;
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
}