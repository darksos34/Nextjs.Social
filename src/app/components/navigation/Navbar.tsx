'use client';
import React, { useState } from 'react';
import Link from 'next/link';
import NavLinks from './NavLinks';
import AuthMenu from './AuthMenu';
import Button from "@/app/components/ui/Button";

type NavbarProps = {
    isAuthenticated?: boolean;
    onLogoutAction?: () => void;
};


export default function Navbar({ isAuthenticated = false, onLogoutAction }: Readonly<NavbarProps>): React.JSX.Element {
    const [open, setOpen] = useState(false);

    return (
        <nav className="nav" role="navigation" aria-label="Main">
            <div className="nav-inner">
                <Link href="/" className="nav-brand">MyApp</Link>

                {/* primary links */}
                <NavLinks onItemClickAction={() => setOpen(false)} />

                {/* auth / toggle aligned right */}
                <AuthMenu
                    isAuthenticated={isAuthenticated}
                    onLogoutAction={onLogoutAction}
                    open={open}
                    toggleOpenAction={() => setOpen((v) => !v)}
                />
            </div>

            {/* mobile menu renders links + auth block */}
            {open && (
                <div className="nav-mobile" role="menu">
                    <NavLinks className="block" onItemClickAction={() => setOpen(false)} />
                    <div style={{ marginTop: '0.5rem' }}>
                        {isAuthenticated ? (
                            <Button
                                type="button"
                                onClick={() => {
                                    setOpen(false);
                                    onLogoutAction?.();
                                }}
                                className="nav-link"
                            >
                                Logout
                            </Button>
                        ) : (
                            <Link href="/login" onClick={() => setOpen(false)} className="nav-link block">Login</Link>
                        )}
                    </div>
                </div>
            )}
        </nav>
    );
}
