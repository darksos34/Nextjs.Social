'use client';
import React from 'react';
import Link from 'next/link';

type Props = {
    isAuthenticated?: boolean;
    onLogoutAction?: () => void;
    open?: boolean;
    toggleOpenAction?: () => void;
};

export default function AuthMenu({
                                     isAuthenticated = false,
                                     onLogoutAction,
                                     open = false,
                                     toggleOpenAction = () => {},
                                 }: Props): React.JSX.Element {
    return (
        <div className="nav-auth ml-auto flex items-center gap-3" role="region" aria-label="Authentication">
            {isAuthenticated ? (
                <button
                    type="button"
                    onClick={onLogoutAction}
                    className="inline-flex items-center px-3 py-1 rounded-md text-sm font-medium text-gray-700 bg-white border border-gray-200 hover:bg-gray-50 dark:bg-slate-800 dark:text-gray-100 dark:border-slate-700 dark:hover:bg-slate-700"
                >
                    Logout
                </button>
            ) : (
                <Link
                    href="/login"
                    className="inline-flex items-center px-3 py-1 rounded-md text-sm font-medium text-gray-700 bg-white border border-gray-200 hover:bg-gray-50 dark:bg-slate-800 dark:text-gray-100 dark:border-slate-700 dark:hover:bg-slate-700"
                >
                    Login
                </Link>
            )}

            <button
                type="button"
                aria-expanded={Boolean(open)}
                aria-controls="nav-mobile"
                aria-label={open ? 'Close navigation' : 'Open navigation'}
                onClick={toggleOpenAction}
                className="nav-toggle ml-1 inline-flex p-2 rounded-md text-gray-600 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-slate-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
            >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                    {open ? (
                        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                    ) : (
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                    )}
                </svg>
            </button>
        </div>
    );
}
