// File: `src/app/components/auth/LoginModal.tsx`
'use client';

import React, { useState } from 'react';
import { loginWithToken } from '@/app/lib/auth';

interface LoginModalProps {
    open: boolean;
    onClose: () => void;
    onSuccess?: () => void;
}

export default function LoginModal({ open, onClose, onSuccess }: LoginModalProps) {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    if (!open) return null;

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setError(null);
        if (!email.trim() || !password) {
            setError('Email and password are required.');
            return;
        }

        setLoading(true);
        try {
            const token = typeof window !== 'undefined' ? btoa(`${email}:${password}`) : 'token';
            const res = await loginWithToken(token);
            if (res && (res as any).ok) {
                onSuccess?.();
                onClose();
            } else {
                setError('Invalid credentials.');
            }
        } catch {
            setError('Login failed. Try again.');
        } finally {
            setLoading(false);
        }
    }

    return (
        <div
            role="dialog"
            aria-modal="true"
            style={{
                position: 'fixed',
                inset: 0,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: 'rgba(0,0,0,0.5)',
                zIndex: 60,
                padding: 16,
            }}
            onClick={onClose}
        >
            <div
                onClick={(e) => e.stopPropagation()}
                style={{ width: '100%', maxWidth: 480, background: '#fff', borderRadius: 8, padding: 20 }}
            >
                <h2 style={{ marginBottom: 12 }}>Sign in</h2>

                <form onSubmit={handleSubmit} noValidate>
                    <label style={{ display: 'block', marginBottom: 8 }}>
                        <div style={{ fontSize: 13 }}>Email</div>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            style={{ width: '100%', padding: 8, marginTop: 6 }}
                            aria-label="email"
                        />
                    </label>

                    <label style={{ display: 'block', marginBottom: 12 }}>
                        <div style={{ fontSize: 13 }}>Password</div>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                            style={{ width: '100%', padding: 8, marginTop: 6 }}
                            aria-label="password"
                        />
                    </label>

                    {error && (
                        <div role="alert" style={{ color: 'crimson', marginBottom: 12 }}>
                            {error}
                        </div>
                    )}

                    <div style={{ display: 'flex', gap: 8 }}>
                        <button
                            type="submit"
                            disabled={loading}
                            style={{
                                flex: 1,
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

                        <button
                            type="button"
                            onClick={onClose}
                            style={{
                                padding: '10px 14px',
                                borderRadius: 6,
                                border: '1px solid #ddd',
                                background: '#fff',
                                cursor: 'pointer',
                            }}
                        >
                            Cancel
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
