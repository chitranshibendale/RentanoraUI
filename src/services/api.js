import {
    API_BASE_PATH,
    API_CREDENTIALS_MODE,
    API_ERROR_PREFIX,
    BEARER_TOKEN_PREFIX,
    HTTP_HEADERS,
    HTTP_STATUS,
    JSON_CONTENT_TYPE,
} from '../constants/apiConstants.js';

import {
    clearAccessToken,
    getAccessToken,
} from './tokenStore.js';

export async function apiRequest(path, options = {}) {
    const token = getAccessToken();
    const headers = new Headers(options.headers);

    if (!headers.has(HTTP_HEADERS.ACCEPT)) {
        headers.set(HTTP_HEADERS.ACCEPT, JSON_CONTENT_TYPE);
    }

    if (token !== null) {
        headers.set(
            HTTP_HEADERS.AUTHORIZATION,
            `${BEARER_TOKEN_PREFIX}${token}`
        );
    }

    const response = await fetch(`${API_BASE_PATH}${path}`, {
        ...options,
        credentials: API_CREDENTIALS_MODE,
        headers,
    });

    if (!response.ok) {
        if (
            response.status === HTTP_STATUS.UNAUTHORIZED &&
            token !== null &&
            getAccessToken() === token
        ) {
            clearAccessToken();
        }

        const error = new Error(
            `${API_ERROR_PREFIX} ${response.status}`
        );

        error.status = response.status;
        error.apiMessage = await readErrorMessage(response);
        throw error;
    }

    if (response.status === HTTP_STATUS.NO_CONTENT) {
        return null;
    }

    return response.json();
}

async function readErrorMessage(response) {
    try {
        const body = await response.json();
        return typeof body?.message === 'string' ? body.message : '';
    } catch {
        return '';
    }
}
