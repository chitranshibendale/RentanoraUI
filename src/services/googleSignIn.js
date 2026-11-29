import { COGNITO_OAUTH } from '../constants/apiConstants.js';
import urls from '../constants/urls.js';
import { setAccessToken } from './tokenStore.js';

function base64Url(bytes) {
    return btoa(String.fromCharCode(...bytes))
        .replace(/\+/g, '-')
        .replace(/\//g, '_')
        .replace(/=+$/, '');
}

function randomString(byteCount) {
    return base64Url(crypto.getRandomValues(new Uint8Array(byteCount)));
}

async function codeChallenge(verifier) {
    const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(verifier));
    return base64Url(new Uint8Array(digest));
}

function redirectUri() {
    return `${window.location.origin}${urls.authCallback}`;
}

export async function startGoogleSignIn(returnTo, isRetry = false) {
    const verifier = randomString(48);
    const state = randomString(24);
    sessionStorage.setItem(COGNITO_OAUTH.PENDING_KEY, JSON.stringify({ verifier, state, returnTo, isRetry }));

    const params = new URLSearchParams({
        identity_provider: COGNITO_OAUTH.GOOGLE_PROVIDER,
        client_id: COGNITO_OAUTH.CLIENT_ID,
        response_type: 'code',
        scope: COGNITO_OAUTH.SCOPES,
        redirect_uri: redirectUri(),
        state,
        code_challenge: await codeChallenge(verifier),
        code_challenge_method: 'S256',
    });

    window.location.assign(`${COGNITO_OAUTH.DOMAIN}/oauth2/authorize?${params}`);
}

export function endCognitoSession() {
    const params = new URLSearchParams({
        client_id: COGNITO_OAUTH.CLIENT_ID,
        logout_uri: `${window.location.origin}${urls.home}`,
    });

    window.location.assign(`${COGNITO_OAUTH.DOMAIN}/logout?${params}`);
}

export async function completeGoogleSignIn(searchParams) {
    const pending = JSON.parse(sessionStorage.getItem(COGNITO_OAUTH.PENDING_KEY) ?? 'null');
    sessionStorage.removeItem(COGNITO_OAUTH.PENDING_KEY);

    const accountLinked = searchParams.get('error_description')?.includes(COGNITO_OAUTH.ACCOUNT_LINKED);
    if (pending && !pending.isRetry && accountLinked && searchParams.get('state') === pending.state) {
        await startGoogleSignIn(pending.returnTo, true);
        return null;
    }

    const code = searchParams.get('code');
    if (!pending || !code || searchParams.get('state') !== pending.state) {
        throw new Error('Google sign-in could not be completed.');
    }

    const response = await fetch(`${COGNITO_OAUTH.DOMAIN}/oauth2/token`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({
            grant_type: 'authorization_code',
            client_id: COGNITO_OAUTH.CLIENT_ID,
            code,
            redirect_uri: redirectUri(),
            code_verifier: pending.verifier,
        }),
    });

    if (!response.ok) {
        throw new Error('Google sign-in could not be completed.');
    }
    const tokens = await response.json();
    setAccessToken(tokens.access_token, tokens.expires_in);

    return pending.returnTo || urls.home;
}
