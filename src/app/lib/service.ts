/*
  Minimal fetch wrapper that attaches Authorization header when token exists.
  Usage: service.get('/api/me') or service.post('/api/thing', { name: 'x' })
*/
import { getToken } from './auth';

type Options = RequestInit & { json?: any };

async function request(path: string, opts: Options = {}) {
    const headers: Record<string, string> = { 'Accept': 'application/json' };
    if (opts.json !== undefined) {
        headers['Content-Type'] = 'application/json';
    }
    const token = getToken();
    if (token) headers['Authorization'] = `Bearer ${token}`;

    const res = await fetch(path, {
        ...opts,
        headers: { ...(opts.headers as Record<string, string> | undefined), ...headers },
        body: opts.json !== undefined ? JSON.stringify(opts.json) : opts.body,
    });

    if (!res.ok) {
        const text = await res.text().catch(() => '');
        throw new Error(`Request failed: ${res.status} ${text}`);
    }
    const ct = res.headers.get('content-type') || '';
    if (ct.includes('application/json')) return res.json();
    return res.text();
}

export const service = {
    get: (path: string) => request(path, { method: 'GET' }),
    post: (path: string, json?: any) => request(path, { method: 'POST', json }),
    put: (path: string, json?: any) => request(path, { method: 'PUT', json }),
    del: (path: string) => request(path, { method: 'DELETE' }),
};
