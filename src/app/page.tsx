// File: `src/app/page.tsx`
'use client';

import React, { useState } from 'react';
import AddProfile from '@/app/components/profiles/addProfile';
import Link from 'next/link';
import { ROUTES } from '@/app/routes/routes';

export default function Home() {
    const [showAdd, setShowAdd] = useState(false);

    const hiddenPatterns = ['/profiles', 'create-profile'];

    const visible = ROUTES.filter(route =>
        !hiddenPatterns.some(p => route.path.includes(p))
    );

    return (
        <main className="max-w-3xl mx-auto my-16 px-4">
            <h1 className="text-2xl font-semibold mb-6">Site pages</h1>

            <ul className="space-y-3">
                {visible.map(r => (
                    <li key={r.path}>
                        <Link
                            href={r.path}
                            className="inline-block px-4 py-2 rounded-md bg-blue-600 text-white hover:bg-blue-700"
                        >
                            {r.label}
                        </Link>
                    </li>
                ))}
            </ul>

            <div className="mt-8">
                <button
                    type="button"
                    onClick={() => setShowAdd(v => !v)}
                    className="px-4 py-2 rounded-md border bg-gray-100"
                >
                    {showAdd ? 'Hide add profile' : 'Show add profile'}
                </button>
            </div>

            {showAdd && (
                <section className="mt-6">
                    <AddProfile />
                </section>
            )}
        </main>
    );
}
