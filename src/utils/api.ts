import { useAuthStore } from '../store/authStore';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

// HTTP interceptor for adding auth token to requests
export async function fetchWithAuth(url: string, options: RequestInit = {}) {
    const { accessToken, refreshAccessToken } = useAuthStore.getState();

    const headers: Record<string, string> = {
        'Content-Type': 'application/json',
        ...(options.headers as Record<string, string>),
    };

    if (accessToken) {
        headers['Authorization'] = `Bearer ${accessToken}`;
    }

    let response = await fetch(`${API_URL}${url}`, {
        ...options,
        headers,
    });

    // If 401 or 403, try to refresh token
    if (response.status === 401 || response.status === 403) {
        try {
            await refreshAccessToken();

            // Retry request with new token
            const newAccessToken = useAuthStore.getState().accessToken;
            if (newAccessToken) {
                headers['Authorization'] = `Bearer ${newAccessToken}`;
            }

            response = await fetch(`${API_URL}${url}`, {
                ...options,
                headers,
            });
        } catch (error) {
            // Refresh failed, user will be logged out by authStore
            throw error;
        }
    }

    return response;
}
