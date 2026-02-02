import React from 'react';
import { Header } from '@/components/layout/Header';

export default function ValuationLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="min-h-screen bg-[#F3F5F7] flex flex-col">
            {/* Header */}
            <Header />

            {/* Main Content */}
            <main className="flex-1 w-full">
                {children}
            </main>
        </div>
    );
}
