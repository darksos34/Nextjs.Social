import { NextResponse } from 'next/server';
import { getProfile, updateProfile, deleteProfile } from '../lib/api';


export async function GET(_req: Request, { params }: { params: { id: string } }) {
    try {
        const profile = await getProfile(params.id);
        return NextResponse.json(profile);
    } catch (err) {
        const message = err instanceof Error ? err.message : String(err);
        const status = message.includes('not found') ? 404 : 500;
        return NextResponse.json({ error: message }, { status });
    }
}

export async function PUT(req: Request, { params }: { params: { id: string } }) {
    try {
        const payload = await req.json();
        const updated = await updateProfile(params.id, payload);
        return NextResponse.json(updated);
    } catch (err) {
        const message = err instanceof Error ? err.message : String(err);
        return NextResponse.json({ error: message }, { status: 500 });
    }
}

export async function DELETE(_req: Request, { params }: { params: { id: string } }) {
    try {
        await deleteProfile(params.id);
        return new Response(null, { status: 204 });
    } catch (err) {
        const message = err instanceof Error ? err.message : String(err);
        return NextResponse.json({ error: message }, { status: 500 });
    }
}
