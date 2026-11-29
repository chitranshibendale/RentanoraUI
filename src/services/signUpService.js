import {
    AUTH_API_PATHS,
    HTTP_HEADERS,
    HTTP_METHODS,
    JSON_CONTENT_TYPE,
} from '../constants/apiConstants.js';

import { apiRequest } from './api.js';

function postJson(path, body, sessionToken) {
    const headers = {
        [HTTP_HEADERS.CONTENT_TYPE]: JSON_CONTENT_TYPE,
    };

    if (sessionToken) {
        headers[HTTP_HEADERS.VERIFICATION_SESSION] = sessionToken;
    }

    return apiRequest(path, {
        method: HTTP_METHODS.POST,
        headers,
        body: JSON.stringify(body ?? {}),
    });
}

export function startVerification() {
    return postJson(AUTH_API_PATHS.START_VERIFICATION);
}

export function sendVerificationCode(sessionToken, channel, destination, purpose) {
    return postJson(
        AUTH_API_PATHS.SEND_VERIFICATION_CODE,
        purpose ? { channel, destination, purpose } : { channel, destination },
        sessionToken,
    );
}

export function confirmVerificationCode(sessionToken, channel, destination, code) {
    return postJson(
        AUTH_API_PATHS.CONFIRM_VERIFICATION_CODE,
        { channel, destination, code },
        sessionToken,
    );
}

export function signUp(sessionToken, details) {
    return postJson(AUTH_API_PATHS.SIGN_UP, details, sessionToken);
}

export function resetPassword(sessionToken, email, newPassword) {
    return postJson(AUTH_API_PATHS.RESET_PASSWORD, { email, newPassword }, sessionToken);
}
