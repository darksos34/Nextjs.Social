/*
  Simple auth token helpers stored in localStorage.
  Adapt to your real auth (cookies, secure storage, server session) as needed.
*/
const TOKEN_KEY = 'app_token';

export function getToken(): string | null {
    try {
        return localStorage.getItem(TOKEN_KEY);
    } catch {
        return null;
    }
}

export function setToken(token: string) {
    try {
        localStorage.setItem(TOKEN_KEY, token);
    } catch {}
}

export function clearToken() {
    try {
        localStorage.removeItem(TOKEN_KEY);
    } catch {}
}

export function isAuthenticated(): boolean {
    return Boolean(getToken());
}

export async function loginWithToken(token: string) {
    // Demo: persist token so client pages can read it
    if (typeof window !== 'undefined') {
        try {
            localStorage.setItem('token', token);
        } catch (e) {
            // ignore storage errors in demo
        }
    }

    // In a real app validate token with server and return response
    return { ok: true };
}


export function logout() {
    clearToken();
    // optional: trigger app-level events, redirect, etc.
}
