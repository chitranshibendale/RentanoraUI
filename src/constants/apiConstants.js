export const API_BASE_PATH = '/api';

export const AUTH_API_PATHS = Object.freeze({
    LOGIN: '/auth/login',
    CURRENT_USER: '/auth/me',
});

export const HTTP_METHODS = Object.freeze({
    GET: 'GET',
    POST: 'POST',
});

export const HTTP_HEADERS = Object.freeze({
    ACCEPT: 'Accept',
    AUTHORIZATION: 'Authorization',
    CONTENT_TYPE: 'Content-Type',
});

export const HTTP_STATUS = Object.freeze({
    NO_CONTENT: 204,
    UNAUTHORIZED: 401,
});

export const JSON_CONTENT_TYPE = 'application/json';
export const BEARER_TOKEN_PREFIX = 'Bearer ';
export const API_CREDENTIALS_MODE = 'omit';
export const API_ERROR_PREFIX = 'API request failed:';

export const AUTH_ERROR_MESSAGES = Object.freeze({
    INVALID_LOGIN_RESPONSE:
        'Unable to complete sign-in. Please try again.',
    TOKEN_EXPIRED:
        'Your sign-in has expired. Please sign in again.',
});