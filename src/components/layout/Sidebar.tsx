"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
    LayoutGrid,
    PlusCircle,
    Building2,
    Store,
    Landmark,
    Home,
    ChevronDown,
    Settings,
    LogOut,
    PieChart,
    Users
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface MenuItem {
    id: string;
    label: string;
    icon: React.ReactNode;
    href?: string;
    children?: MenuItem[];
}

const menuItems: MenuItem[] = [
    {
        id: 'overview',
        label: 'Genel Bakış',
        icon: <LayoutGrid className="w-5 h-5" />,
        href: '/dashboard',
    },
    {
        id: 'talep-olustur',
        label: 'Talep Yönetimi',
        icon: <PlusCircle className="w-5 h-5" />,
        children: [
            {
                id: 'tarla-degerleme',
                label: 'Tarla Değerlemesi',
                icon: <Landmark className="w-4 h-4" />,
                href: '/degerleme/yeni?tip=TARLA',
            },
            {
                id: 'konut-degerleme',
                label: 'Konut Değerlemesi',
                icon: <Home className="w-4 h-4" />,
                href: '/degerleme/yeni?tip=KONUT',
            },
            {
                id: 'dukkan-degerleme',
                label: 'Dükkan Değerlemesi',
                icon: <Store className="w-4 h-4" />,
                href: '/degerleme/yeni?tip=DUKKAN',
            },
            {
                id: 'cins-tahsisli-degerleme',
                label: 'Cins Tahsisli',
                icon: <Building2 className="w-4 h-4" />,
                href: '/degerleme/yeni?tip=CINS_TAHSISLI',
            },
        ],
    },
    {
        id: 'analizler',
        label: 'Analizler',
        icon: <PieChart className="w-5 h-5" />,
        href: '/analizler',
    },
    {
        id: 'musteriler',
        label: 'Müşteriler',
        icon: <Users className="w-5 h-5" />,
        href: '/musteriler',
    }
];

export function Sidebar() {
    const [expandedItems, setExpandedItems] = useState<string[]>(['talep-olustur']);
    const pathname = usePathname();

    const toggleExpand = (itemId: string) => {
        setExpandedItems(prev =>
            prev.includes(itemId)
                ? prev.filter(id => id !== itemId)
                : [...prev, itemId]
        );
    };

    return (
        <aside className="w-72 bg-[#121410] text-[#8A8A8A] flex flex-col h-screen font-medium">
            {/* Logo */}
            <div className="p-8 pb-10">
                <Link href="/" className="flex items-center gap-3 group">
                    <div className="w-8 h-8 rounded-full bg-[#D2FF57] flex items-center justify-center text-black">
                        <LayoutGrid className="w-5 h-5" />
                    </div>
                    <span className="text-xl font-bold text-white tracking-tight group-hover:text-[#D2FF57] transition-colors">Eksperix</span>
                </Link>
            </div>

            {/* Navigation */}
            <div className="flex-1 px-6 space-y-8 overflow-y-auto scrollbar-none">
                <div>
                    <p className="text-xs font-bold tracking-widest text-[#4B4B4B] uppercase mb-4 px-3">Menü</p>
                    <div className="space-y-2">
                        {menuItems.map((item) => (
                            <div key={item.id}>
                                {item.children ? (
                                    <>
                                        <button
                                            onClick={() => toggleExpand(item.id)}
                                            className={`
                                                w-full flex items-center justify-between px-4 py-3.5 rounded-2xl transition-all duration-300
                                                ${pathname.includes(item.id) || expandedItems.includes(item.id) ? 'text-white' : 'hover:bg-[#1A1D17] hover:text-white'}
                                            `}
                                        >
                                            <div className="flex items-center gap-3">
                                                {item.icon}
                                                <span>{item.label}</span>
                                            </div>
                                            <ChevronDown className={`w-4 h-4 transition-transform ${expandedItems.includes(item.id) ? 'rotate-180 text-white' : 'text-[#4B4B4B]'}`} />
                                        </button>

                                        <AnimatePresence>
                                            {expandedItems.includes(item.id) && (
                                                <motion.div
                                                    initial={{ height: 0, opacity: 0 }}
                                                    animate={{ height: 'auto', opacity: 1 }}
                                                    exit={{ height: 0, opacity: 0 }}
                                                    className="overflow-hidden"
                                                >
                                                    <div className="ml-4 pl-4 border-l border-[#2A2D25] space-y-1 mt-1 mb-2">
                                                        {item.children.map((child) => {
                                                            const isActive = pathname === child.href;
                                                            return (
                                                                <Link
                                                                    key={child.id}
                                                                    href={child.href || '#'}
                                                                    className={`
                                                                        block px-4 py-2.5 rounded-xl text-sm transition-all duration-300
                                                                        ${isActive
                                                                            ? 'text-[#D2FF57] bg-[#D2FF57]/5 translate-x-1'
                                                                            : 'text-[#8A8A8A] hover:text-white hover:translate-x-1'
                                                                        }
                                                                    `}
                                                                >
                                                                    {child.label}
                                                                </Link>
                                                            )
                                                        })}
                                                    </div>
                                                </motion.div>
                                            )}
                                        </AnimatePresence>
                                    </>
                                ) : (
                                    <Link
                                        href={item.href || '#'}
                                        className={`
                                            flex items-center gap-3 px-4 py-3.5 rounded-2xl transition-all duration-300
                                            ${pathname === item.href
                                                ? 'bg-[#D2FF57] text-[#121410] font-bold shadow-[0_0_20px_rgba(210,255,87,0.3)]'
                                                : 'text-[#8A8A8A] hover:bg-[#1A1D17] hover:text-white'
                                            }
                                        `}
                                    >
                                        {item.icon}
                                        <span>{item.label}</span>
                                    </Link>
                                )}
                            </div>
                        ))}
                    </div>
                </div>

                <div>
                    <p className="text-xs font-bold tracking-widest text-[#4B4B4B] uppercase mb-4 px-3">Ayarlar</p>
                    <div className="space-y-2">
                        <Link href="/settings" className="flex items-center gap-3 px-4 py-3.5 rounded-2xl text-[#8A8A8A] hover:bg-[#1A1D17] hover:text-white transition-all">
                            <Settings className="w-5 h-5" />
                            <span>Genel Ayarlar</span>
                        </Link>
                        <button className="w-full flex items-center gap-3 px-4 py-3.5 rounded-2xl text-[#8A8A8A] hover:bg-[#1A1D17] hover:text-red-400 transition-all">
                            <LogOut className="w-5 h-5" />
                            <span>Çıkış Yap</span>
                        </button>
                    </div>
                </div>
            </div>

            {/* User Profile */}
            <div className="p-6">
                <div className="bg-[#1A1D17] p-4 rounded-3xl flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white font-bold">
                        EK
                    </div>
                    <div className="flex-1 overflow-hidden">
                        <h4 className="text-white text-sm font-bold truncate">Şükrücan C.</h4>
                        <p className="text-xs text-[#4B4B4B] truncate">Eksper Uzmanı</p>
                    </div>
                </div>
            </div>
        </aside>
    );
}
