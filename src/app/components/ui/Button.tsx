// File: `src/app/components/ui/Button.tsx`
import React from 'react';

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
    className?: string;
};

export default function Button({ children, className = '', ...props }: ButtonProps) {
    // Minimal defaults; styling should be provided via `className` or replaced by Radix components.
    return (
        <button
            {...props}
            className={`px-3 py-2 rounded-md focus:outline-none focus:ring ${className}`}
        >
            {children}
        </button>
    );
}

