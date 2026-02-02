"use client";

import { ChevronDown, Check, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';

interface AccordionSectionProps {
    title: string;
    icon: React.ReactNode;
    defaultOpen?: boolean;
    completed?: boolean;
    children: React.ReactNode;
}

export function AccordionSection({
    title,
    icon,
    defaultOpen = false,
    completed = false,
    children
}: AccordionSectionProps) {
    const [isOpen, setIsOpen] = useState(defaultOpen);

    return (
        <div className={`
             rounded-[32px] overflow-hidden bg-white transition-all duration-300
             ${isOpen ? 'shadow-[0_20px_40px_-5px_rgba(0,0,0,0.05)]' : 'shadow-[0_2px_10px_rgba(0,0,0,0.02)]'}
             border border-slate-100/50
        `}>
            {/* Header */}
            <button
                type="button"
                onClick={() => setIsOpen(!isOpen)}
                className="w-full flex items-center justify-between p-6 pl-8 cursor-pointer group outline-none"
            >
                <div className="flex items-center gap-5">
                    <div className={`
                        w-12 h-12 rounded-2xl flex items-center justify-center transition-all duration-300
                        ${completed
                            ? 'bg-[#D2FF57] text-[#121410]'
                            : isOpen ? 'bg-[#121410] text-white shadow-xl shadow-black/10' : 'bg-[#F3F5F7] text-[#8A8A8A] group-hover:bg-[#E5E7EB]'}
                    `}>
                        {completed ? <Check className="w-5 h-5 font-bold" /> : icon}
                    </div>
                    <div className="text-left">
                        <h3 className={`text-lg font-bold tracking-tight ${isOpen ? 'text-[#121410]' : 'text-[#4B4B4B]'}`}>{title}</h3>
                        {completed && (
                            <div className="flex items-center gap-1 mt-1">
                                <span className="w-2 h-2 rounded-full bg-[#D2FF57]"></span>
                                <span className="text-xs font-bold text-[#4B4B4B] tracking-wide uppercase">Tamamlandı</span>
                            </div>
                        )}
                    </div>
                </div>

                <div className={`
                    w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300
                    ${isOpen ? 'bg-[#F3F5F7] rotate-180 text-[#121410]' : 'text-[#8A8A8A] group-hover:bg-[#F3F5F7]'}
                `}>
                    <ChevronDown className="w-5 h-5" />
                </div>
            </button>

            {/* Content */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    >
                        <div className="px-8 pb-10">
                            <div className="pt-6 border-t border-slate-100">
                                {children}
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
