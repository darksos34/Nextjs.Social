'use client';
import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

type LinkItem = { href: string; label: string };
type Props = {
    links?: LinkItem[];
    onItemClickAction?: () => void;
    className?: string;
};

const defaultLinks: LinkItem[] = [
    { href: '/', label: 'Home' },
    { href: '/profiles', label: 'Profiles' },
    { href: '/profiles/new', label: 'Create' },
    { href: '/about', label: 'About' },
];

export default function NavLinks({ links = defaultLinks, onItemClickAction, className = 'nav-links' }: Props) {
    const pathname = usePathname() ?? '/';
    return (
        <ul className={className} role="menubar" aria-hidden={false}>
        {links.map((link) => {
                const isActive = pathname === link.href || pathname.startsWith(`${link.href}/`);
                return (
                    <li key={link.href} role="none">
                <Link
                    href={link.href}
                className={`nav-link${isActive ? ' nav-link-active' : ''}`}
                aria-current={isActive ? 'page' : undefined}
                role="menuitem"
                onClick={onItemClickAction}
                    >
                    {link.label}
                    </Link>
                    </li>
            );
            })}
        </ul>
);
}
