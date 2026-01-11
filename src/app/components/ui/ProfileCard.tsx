// File: `src/app/components/profiles/ProfileCard.tsx`
'use client';

import React, { useState } from 'react';
import Card from '@/app/components/ui/Card';
import LoginModal from '@/app/authentication/auth/LoginModal';
import { IProfileData } from '@/app/types/Profile';

interface ProfileCardProps extends Readonly<IProfileData> {
    onMessage?: () => void;
    onView?: () => void;
    className?: string;
}

export default function ProfileCard({
                                        name,
                                        email,
                                        onMessage,
                                        onView,
                                        className = '',
                                    }: ProfileCardProps) {
    const [modalOpen, setModalOpen] = useState(false);
    const [pendingAction, setPendingAction] = useState<'message' | 'view' | null>(null);

    function isAuthenticated() {
        try {
            return !!(typeof window !== 'undefined' && localStorage.getItem('token'));
        } catch {
            return false;
        }
    }

    function handleAuthGuard(action: 'message' | 'view') {
        if (isAuthenticated()) {
            if (action === 'message') onMessage?.();
            if (action === 'view') onView?.();
            return;
        }
        setPendingAction(action);
        setModalOpen(true);
    }

    function handleSuccessAfterLogin() {
        if (pendingAction === 'message') onMessage?.();
        if (pendingAction === 'view') onView?.();
        setPendingAction(null);
    }

    return (
        <>
            <Card
                title={name}
                subtitle={email}
                className={className}
                footer={
                    <div className="flex gap-2">
                        <button
                            type="button"
                            onClick={() => handleAuthGuard('message')}
                            className="px-3 py-1 rounded-md bg-blue-600 text-white text-sm hover:bg-blue-700"
                        >
                            Message
                        </button>
                        <button
                            type="button"
                            onClick={() => handleAuthGuard('view')}
                            className="px-3 py-1 rounded-md border text-sm hover:bg-gray-50 dark:hover:bg-slate-700"
                        >
                            View
                        </button>
                    </div>
                }
            />

            <LoginModal
                open={modalOpen}
                onClose={() => {
                    setModalOpen(false);
                    setPendingAction(null);
                }}
                onSuccess={handleSuccessAfterLogin}
            />
        </>
    );
}
