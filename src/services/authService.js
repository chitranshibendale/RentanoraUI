import { apiRequest } from './api.js';

export async function signIn(email, password) {
    const csrf = await apiRequest('/auth/csrf');

    await apiRequest('/auth/login', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            [csrf.headerName]: csrf.token,
        },
        body: JSON.stringify({ email, password }),
    });

    return getCurrentUser();
}

export async function signOut() {
    const csrf = await apiRequest('/auth/csrf');

    await apiRequest('/auth/logout', {
        method: 'POST',
        headers: {
            [csrf.headerName]: csrf.token,
        },
    });
}

export function getCurrentUser() {
    return apiRequest('/auth/me');
}