import type { IProfileData } from '@/app/types/Profile';

type CreateProfilePayload = Pick<IProfileData, `name` | `email` | `description` | `uuid`>;
type UpdateProfilePayload = Partial<CreateProfilePayload>;

function getApiBase(): string {
    const raw = process.env.API_BASE_URL ?? process.env.NEXT_PUBLIC_API_BASE_URL ?? '';
    return raw.replace(/\/+$/, '');
}

function getBackendApiKey(): string {
    const key = process.env.BACKEND_API_KEY;
    if (!key) throw new Error(`Missing BACKEND_API_KEY in server environment`);
    return key;
}

function buildHeaders(): Record<string, string> {
    return {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${getBackendApiKey()}`,
    };
}

async function secureRequest<T>(path: string, init: RequestInit = {}): Promise<T> {
    const url = `${getApiBase()}${path}`;
    const initHeaders = {
        ...(init.headers as Record<string, string> | undefined),
        ...buildHeaders(),
    };

    const res = await fetch(url, { ...init, headers: initHeaders });
    const text = await res.text();
    let body: any = null;
    try { body = text ? JSON.parse(text) : null; } catch { body = text; }

    if (!res.ok) {
        const message = (body && (body.message || body.error)) || text || res.statusText;
        throw new Error(message);
    }

    return body as T;
}

export async function createProfile(payload: CreateProfilePayload): Promise<IProfileData> {
    return secureRequest<IProfileData>(`/api/profiles`, {
        method: `POST`,
        body: JSON.stringify(payload),
    });
}

export async function getProfiles(): Promise<IProfileData[]> {
    return secureRequest<IProfileData[]>(`/api/profiles`);
}

export async function getProfile(uuid: string | number): Promise<IProfileData> {
    return secureRequest<IProfileData>(`/api/profiles/${uuid}`);
}

export async function updateProfile(uuid: string | number, payload: UpdateProfilePayload): Promise<IProfileData> {
    return secureRequest<IProfileData>(`/api/profiles/${uuid}`, {
        method: `PUT`,
        body: JSON.stringify(payload),
    });
}

export async function deleteProfile(uuid: string | number): Promise<void> {
    await secureRequest<void>(`/api/profiles/${uuid}`, { method: `DELETE` });
}
