import type { IProfileData } from '@/app/types/Profile';

type CreatePayload = Partial<IProfileData>;

function buildApiBase(): string {
    const rawBase = process.env.NEXT_PUBLIC_API_BASE_URL ?? '';
    const rawPath = process.env.NEXT_PUBLIC_API_PATH ?? '/api';
    const base = rawBase.replace(/\/+$/, '');
    const path = (`/${rawPath}`).replaceAll(/\/+/g, '/').replace(/\/+$/, '');
    return base ? `${base}${path}` : path;
}

function join(base: string, segment: string): string {
    return `${base.replace(/\/+$/, '')}/${segment.replace(/^\/+/, '')}`;
}

async function handleResponse<T>(res: Response): Promise<T> {
    const text = await res.text();
    let body: any = null;
    try { body = text ? JSON.parse(text) : null; } catch { body = text; }
    if (!res.ok) {
        const message = (body && (body.message || body.error)) || text || res.statusText;
        throw new Error(message);
    }
    return body as T;
}

export async function createProfile(payload: CreatePayload): Promise<IProfileData> {
    const apiBase = buildApiBase();
    const url = join(apiBase, '/profile');
    const res = await fetch(url, {
        method: 'POST',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
    });
    return handleResponse<IProfileData>(res);
}

export async function getProfiles(): Promise<IProfileData[]> {
    const apiBase = buildApiBase();
    const url = join(apiBase, '/profile');
    const res = await fetch(url, { credentials: 'same-origin' });
    return handleResponse<IProfileData[]>(res);
}

export async function getProfile(uuid: string | number): Promise<IProfileData> {
    const apiBase = buildApiBase();
    const url = join(apiBase, `/profile/${uuid}`);
    const res = await fetch(url, { credentials: 'same-origin' });
    return handleResponse<IProfileData>(res);
}

export async function updateProfile(uuid: string | number, payload: Partial<IProfileData>): Promise<IProfileData> {
    const apiBase = buildApiBase();
    const url = join(apiBase, `/profile/${uuid}`);
    const res = await fetch(url, {
        method: 'PUT',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
    });
    return handleResponse<IProfileData>(res);
}

export async function deleteProfile(uuid: string | number): Promise<void> {
    const apiBase = buildApiBase();
    const url = join(apiBase, `/profile/${uuid}`);
    const res = await fetch(url, { method: 'DELETE', credentials: 'same-origin' });
    await handleResponse<void>(res);
}

export default {
    createProfile,
    getProfiles,
    getProfile,
    updateProfile,
    deleteProfile,
};
