export const API_BASE_PATH = '/api';

export const AUTH_API_PATHS = Object.freeze({
    LOGIN: '/auth/login',
    CURRENT_USER: '/auth/me',
    SIGN_UP: '/auth/signup',
    START_VERIFICATION: '/auth/verification/session',
    SEND_VERIFICATION_CODE: '/auth/verification/send-code',
    CONFIRM_VERIFICATION_CODE: '/auth/verification/confirm-code',
    RESET_PASSWORD: '/auth/password/reset',
});

export const VERIFICATION_PURPOSE = Object.freeze({
    SIGN_UP: 'sign-up',
    PASSWORD_RESET: 'password-reset',
});

export const LISTING_API_PATHS = Object.freeze({
    IMAGE_UPLOADS: '/listings/image-uploads',
    CREATE: '/listings',
    LIVE: '/listings',
    MINE: '/listings/mine',
});

export const listingApiPath = listingId => `/listings/${encodeURIComponent(listingId)}`;

export const LISTING_IMAGE_SIZES = Object.freeze({
    THUMB: 'thumb',
    MEDIUM: 'medium',
    LARGE: 'large',
});

export const listingImageUrl = (imageId, size) => `/images/${imageId}/${size}.webp`;

export const listingThumbnailUrl = imageId => listingImageUrl(imageId, LISTING_IMAGE_SIZES.THUMB);

export const HTTP_METHODS = Object.freeze({
    GET: 'GET',
    POST: 'POST',
    PUT: 'PUT',
});

export const HTTP_HEADERS = Object.freeze({
    ACCEPT: 'Accept',
    AUTHORIZATION: 'Authorization',
    CONTENT_TYPE: 'Content-Type',
    VERIFICATION_SESSION: 'X-Verification-Session',
});

export const HTTP_STATUS = Object.freeze({
    NO_CONTENT: 204,
    NOT_FOUND: 404,
    UNAUTHORIZED: 401,
    FORBIDDEN: 403,
    CONFLICT: 409,
    TOO_MANY_REQUESTS: 429,
});

export const JSON_CONTENT_TYPE = 'application/json';
export const BEARER_TOKEN_PREFIX = 'Bearer ';
export const API_CREDENTIALS_MODE = 'omit';
export const API_ERROR_PREFIX = 'API request failed:';
export const PHOTO_UPLOAD_ERROR_PREFIX = 'Photo upload failed:';
export const AUTH_STORAGE_KEY = 'rentanora.auth';
export const COGNITO_OAUTH = Object.freeze({
    DOMAIN: 'https://us-east-1tnco83hfo.auth.us-east-1.amazoncognito.com',
    CLIENT_ID: '5ulu6p23a5nnfmnbk7measv53t',
    GOOGLE_PROVIDER: 'Google',
    SCOPES: 'openid email profile aws.cognito.signin.user.admin',
    PENDING_KEY: 'rentanora.oauth',
    ACCOUNT_LINKED: 'ACCOUNT_LINKED',
});

export const AUTH_ERROR_MESSAGES = Object.freeze({
    INVALID_LOGIN_RESPONSE:
        'Unable to complete sign-in. Please try again.',
    TOKEN_EXPIRED:
        'Your sign-in has expired. Please sign in again.',
});