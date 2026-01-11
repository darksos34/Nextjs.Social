import React from 'react';

interface CardProps {
    title?: React.ReactNode;
    subtitle?: React.ReactNode;
    children?: React.ReactNode;
    footer?: React.ReactNode;
    className?: string;
    style?: React.CSSProperties;
    onClick?: (e: React.MouseEvent<HTMLDivElement>) => void;
    role?: string;
}

export default function Card({
                                 title,
                                 subtitle,
                                 children,
                                 footer,
                                 className = '',
                                 style,
                                 onClick,
                                 role = 'article',
                             }: Readonly<CardProps>) {
    return (
        <div
            role={role}
            onClick={onClick}
            className={`max-w-md mx-auto bg-white dark:bg-slate-800 border rounded-lg shadow-sm p-4 ${className}`}
            style={{ borderColor: 'var(--accent)', ...style }}
        >
            {(title || subtitle) && (
                <header className="flex items-start justify-between">
                    <div>
                        {title && <h3 className="text-lg font-semibold">{title}</h3>}
                        {subtitle && <p className="text-sm text-gray-500 dark:text-gray-400">{subtitle}</p>}
                    </div>
                </header>
            )}

            <div className="mt-3">
                {children}
            </div>

            {footer && <div className="mt-3">{footer}</div>}
        </div>
    );
}
