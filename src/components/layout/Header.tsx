"use client";

import React from 'react';
import { Bell, Search, Settings, Moon, LayoutGrid, User } from 'lucide-react';
import Link from 'next/link';

export function Header() {
    const [isDark, setIsDark] = React.useState(false);

    const toggleTheme = () => {
        setIsDark(!isDark);
        document.documentElement.classList.toggle('dark');
    };

    return (
        <header className="h-16 bg-white sticky top-0 z-50 px-6 flex items-center justify-between border-b border-slate-100 shadow-sm">
            {/* Sol: Logo */}
            <Link href="/" className="flex items-center gap-2 group">
                <div className="w-8 h-8 rounded-lg bg-[#121410] flex items-center justify-center text-[#D2FF57] shadow-lg shadow-black/10">
                    <LayoutGrid className="w-5 h-5" />
                </div>
                <span className="text-lg font-bold text-[#121410] tracking-tight group-hover:text-[#D2FF57] transition-all">Eksperix</span>
            </Link>

            {/* Sağ: Aksiyonlar ve Profil */}
            <div className="flex items-center gap-3">
                {/* Theme Toggle */}
                <button
                    onClick={toggleTheme}
                    className="w-9 h-9 rounded-full bg-[#F3F5F7] flex items-center justify-center text-[#121410] hover:bg-[#121410] hover:text-[#D2FF57] transition-all duration-300"
                >
                    {isDark ? <Moon className="w-4 h-4" /> : <Moon className="w-4 h-4 rotate-180" />}
                </button>

                {/* Settings */}
                <button
                    onClick={() => alert("Ayarlar paneli henüz aktif değil.")}
                    className="w-9 h-9 rounded-full bg-[#F3F5F7] flex items-center justify-center text-[#121410] hover:bg-[#121410] hover:text-[#D2FF57] transition-all duration-300"
                >
                    <Settings className="w-4 h-4" />
                </button>

                {/* Divider */}
                <div className="h-6 w-px bg-slate-200 mx-1"></div>

                {/* Profile */}
                <div className="flex items-center gap-2 pl-1 cursor-pointer group" onClick={() => alert("Profil sayfası.")}>
                    <div className="text-right hidden sm:block">
                        <p className="text-xs font-bold text-[#121410] group-hover:text-[#6F3FFD] transition-colors">Şükrücan C.</p>
                        <p className="text-[10px] text-[#8A8A8A] font-medium leading-tight">Eksper Uzmanı</p>
                    </div>
                    <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-[#6F3FFD] to-[#D295FE] p-0.5">
                        <div className="w-full h-full rounded-full bg-white flex items-center justify-center overflow-hidden">
                            {/* Placeholder for user image if provided, otherwise icon */}
                            <User className="w-4 h-4 text-[#6F3FFD]" />
                        </div>
                    </div>
                </div>
            </div>
        </header>
    );
}
