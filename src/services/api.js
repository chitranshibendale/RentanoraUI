export async function apiRequest(path, options = {}) {
    const response = await fetch(`/api${path}`, {
        ...options,
        credentials: 'include',
        headers: {
            Accept: 'application/json',
            ...options.headers,
        },
    });

    if (!response.ok) {
        throw new Error(`API request failed: ${response.status}`);
    }

    if (response.status === 204) {
        return null;
    }

    return response.json();
}