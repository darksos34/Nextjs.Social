'use client';

import React, {JSX, useState} from 'react';
import { useRouter } from 'next/navigation';
import { loginWithToken } from '@/app/lib/auth';

export default function LoginPage(): JSX.Element {
    const router = useRouter();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setError(null);

        if (!email.trim() || !password) {
            setError('Email and password are required.');
            return;
        }

        setLoading(true);
        try {
            // Demo token generation — replace with real auth call
            const token = typeof window !== 'undefined' ? btoa(`${email}:${password}`) : 'token';
            const res = await loginWithToken(token);
            if (res && (res as any).ok) {
                router.push('/');
            } else {
                setError('Invalid credentials.');
            }
        } catch (err) {
            setError('Login failed. Try again.');
        } finally {
            setLoading(false);
        }
    }

    return (
        <main style={{ maxWidth: 480, margin: '3rem auto', padding: '1rem' }}>
            <h1 style={{ marginBottom: '1rem' }}>Sign in</h1>

            <form onSubmit={handleSubmit} noValidate>
                <label style={{ display: 'block', marginBottom: 8 }}>
                    <span style={{ display: 'block', fontSize: 14 }}>Email</span>
                    <input
                        type="email"
                        value={email}
                        onChange={e => setEmail(e.target.value)}
                        required
                        style={{ width: '100%', padding: '8px 10px', marginTop: 6 }}
                        aria-label="email"
                    />
                </label>

                <label style={{ display: 'block', marginBottom: 12 }}>
                    <span style={{ display: 'block', fontSize: 14 }}>Password</span>
                    <input
                        type="password"
                        value={password}
                        onChange={e => setPassword(e.target.value)}
                        required
                        style={{ width: '100%', padding: '8px 10px', marginTop: 6 }}
                        aria-label="password"
                    />
                </label>

                {error && (
                    <div role="alert" style={{ color: 'crimson', marginBottom: 12 }}>
                        {error}
                    </div>
                )}

                <button
                    type="submit"
                    disabled={loading}
                    style={{
                        width: '100%',
                        padding: '10px 14px',
                        background: '#2563eb',
                        color: '#fff',
                        border: 'none',
                        borderRadius: 6,
                        cursor: loading ? 'default' : 'pointer',
                        opacity: loading ? 0.7 : 1,
                    }}
                >
                    {loading ? 'Signing in…' : 'Sign in'}
                </button>
            </form>
        </main>
    );
}
