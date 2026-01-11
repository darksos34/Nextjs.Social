
import React from 'react';
import './globals.css';
import Navbar from './components/navigation/Navbar';

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
    return (
        <html lang="en">
        <body>
        <Navbar />
        <div className="min-h-screen bg-white dark:bg-slate-900 text-gray-900 dark:text-gray-100">
            {children}
        </div>
        </body>
        </html>
    );
}
