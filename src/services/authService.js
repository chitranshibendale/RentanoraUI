import {
    AUTH_API_PATHS,
    HTTP_HEADERS,
    HTTP_METHODS,
    JSON_CONTENT_TYPE,
} from '../constants/apiConstants.js';

import { apiRequest } from './api.js';
import { endCognitoSession } from './googleSignIn.js';

import {
    clearAccessToken,
    getAccessToken,
    setAccessToken,
} from './tokenStore.js';

export async function signIn(email, password) {
    clearAccessToken();

    try {
        const result = await apiRequest(AUTH_API_PATHS.LOGIN, {
            method: HTTP_METHODS.POST,
            headers: {
                [HTTP_HEADERS.CONTENT_TYPE]: JSON_CONTENT_TYPE,
            },
            body: JSON.stringify({ email, password }),
        });

        setAccessToken(result?.accessToken, result?.expiresIn);

        return await getCurrentUser();
    } catch (error) {
        clearAccessToken();
        throw error;
    }
}

export async function signOut() {
    clearAccessToken();
    endCognitoSession();
}

export async function getCurrentUser() {
    if (getAccessToken() === null) {
        return null;
    }

    return apiRequest(AUTH_API_PATHS.CURRENT_USER, {
        method: HTTP_METHODS.GET,
    });
}