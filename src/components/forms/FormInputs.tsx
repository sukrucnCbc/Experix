import { UseFormRegisterReturn, FieldError } from 'react-hook-form';
import { Sparkles, CornerDownRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label: string;
    registration?: UseFormRegisterReturn;
    error?: FieldError;
    suffix?: string;
    hint?: string;
    filledByAI?: boolean;
}

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
    label: string;
    options: ({ label: string; value: string } | string | { group: string; items: (string | { label: string; value: string })[] })[];
    registration?: UseFormRegisterReturn;
    error?: FieldError;
    filledByAI?: boolean;
}

interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
    label: string;
    registration?: UseFormRegisterReturn;
    error?: FieldError;
    filledByAI?: boolean;
}

export function TextInput({ label, registration, error, suffix, hint, className, filledByAI, ...props }: InputProps) {
    return (
        <div className={`space-y-1.5 ${className}`}>
            <div className="flex items-center gap-1.5 ml-1">
                <label className="block text-[11px] font-black text-[#121410] tracking-wider uppercase opacity-80">{label}</label>
                <AnimatePresence>
                    {filledByAI && (
                        <motion.div
                            initial={{ scale: 0, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            className="flex items-center gap-1 bg-blue-50 text-[#2563EB] px-1.5 py-0.5 rounded-md border border-blue-100"
                        >
                            <CornerDownRight className="w-2.5 h-2.5" />
                            <span className="text-[8px] font-black uppercase tracking-tighter -mt-0.5">PDF</span>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
            <div className="relative group">
                <input
                    {...registration}
                    {...props}
                    className={`
            w-full px-4 py-3 rounded-xl bg-[#F9FAFB] border-0 outline-none
            focus:ring-2 focus:ring-[#D2FF57] focus:bg-white 
            transition-all duration-300 text-[#121410] placeholder:text-[#BBB] font-medium text-sm
            disabled:bg-slate-50 disabled:text-slate-400
            ${error ? 'ring-2 ring-red-300 bg-red-50' : 'hover:bg-[#F3F5F7]'}
            ${suffix ? 'pr-12' : ''}
          `}
                />
                {suffix && (
                    <span className="absolute right-4 top-1/2 -translate-y-1/2 text-[#8A8A8A] font-bold text-xs pointer-events-none pl-2">
                        {suffix}
                    </span>
                )}
            </div>
            {hint && !error && <p className="text-[10px] text-slate-400 ml-1">{hint}</p>}
            {error && <p className="text-[10px] font-bold text-red-500 ml-1 flex items-center gap-1">
                <span className="w-1 h-1 rounded-full bg-red-500 inline-block"></span>
                {error.message}
            </p>}
        </div>
    )
}

export function NumberInput({ label, registration, error, ...props }: InputProps) {
    return (
        <TextInput
            label={label}
            type="number"
            registration={registration}
            error={error}
            {...props}
        />
    )
}

export function DateInput({ label, registration, error, ...props }: InputProps) {
    return (
        <TextInput
            label={label}
            type="date"
            registration={registration}
            error={error}
            {...props}
        />
    )
}

export function SelectInput({ label, options, registration, error, className, filledByAI, ...props }: SelectProps) {
    return (
        <div className={`space-y-1.5 ${className}`}>
            <div className="flex items-center gap-1.5 ml-1">
                <label className="block text-[11px] font-black text-[#121410] tracking-wider uppercase opacity-80">{label}</label>
                <AnimatePresence>
                    {filledByAI && (
                        <motion.div
                            initial={{ scale: 0, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            className="flex items-center gap-1 bg-blue-50 text-[#2563EB] px-1.5 py-0.5 rounded-md border border-blue-100"
                        >
                            <CornerDownRight className="w-2.5 h-2.5" />
                            <span className="text-[8px] font-black uppercase tracking-tighter -mt-0.5">PDF</span>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
            <div className="relative group">
                <select
                    {...registration}
                    {...props}
                    className={`
            w-full px-4 py-3 rounded-xl bg-[#F9FAFB] border-0 outline-none appearance-none
            focus:ring-2 focus:ring-[#D2FF57] focus:bg-white 
            transition-all duration-300 text-[#121410] font-medium cursor-pointer text-sm
            ${error ? 'ring-2 ring-red-300 bg-red-50' : 'hover:bg-[#F3F5F7]'}
          `}
                >
                    <option value="">Seçiniz</option>
                    {options.map((opt: any, i) => {
                        if (typeof opt === 'object' && 'group' in opt) {
                            return (
                                <optgroup key={i} label={opt.group}>
                                    {opt.items.map((item: any, j: number) => {
                                        const value = typeof item === 'string' ? item : item.value;
                                        const label = typeof item === 'string' ? item : item.label;
                                        return <option key={j} value={value}>{label}</option>
                                    })}
                                </optgroup>
                            );
                        }
                        const value = typeof opt === 'string' ? opt : opt.value;
                        const label = typeof opt === 'string' ? opt : opt.label;
                        return <option key={i} value={value}>{label}</option>
                    })}
                </select>
                <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-[#8A8A8A]">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                </div>
            </div>
            {error && <p className="text-[10px] font-bold text-red-500 ml-1 flex items-center gap-1">
                <span className="w-1 h-1 rounded-full bg-red-500 inline-block"></span>
                {error.message}
            </p>}
        </div>
    )
}

export function TextareaInput({ label, registration, error, className, filledByAI, ...props }: TextareaProps) {
    return (
        <div className={`space-y-1.5 ${className}`}>
            <div className="flex items-center gap-1.5 ml-1">
                <label className="block text-[11px] font-black text-[#121410] tracking-wider uppercase opacity-80">{label}</label>
                <AnimatePresence>
                    {filledByAI && (
                        <motion.div
                            initial={{ scale: 0, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            className="flex items-center gap-1 bg-blue-50 text-[#2563EB] px-1.5 py-0.5 rounded-md border border-blue-100"
                        >
                            <CornerDownRight className="w-2.5 h-2.5" />
                            <span className="text-[8px] font-black uppercase tracking-tighter -mt-0.5">PDF</span>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
            <textarea
                {...registration}
                {...props}
                className={`
          w-full px-4 py-3 rounded-xl bg-[#F9FAFB] border-0 outline-none resize-y min-h-[100px]
          focus:ring-2 focus:ring-[#D2FF57] focus:bg-white 
          transition-all duration-300 text-[#121410] placeholder:text-[#BBB] font-medium text-sm
          disabled:bg-slate-50 disabled:text-slate-400
          ${error ? 'ring-2 ring-red-300 bg-red-50' : 'hover:bg-[#F3F5F7]'}
        `}
            />
            {error && <p className="text-[10px] font-bold text-red-500 ml-1 flex items-center gap-1">
                <span className="w-1 h-1 rounded-full bg-red-500 inline-block"></span>
                {error.message}
            </p>}
        </div>
    )
}

export function CheckboxInput({ label, registration, className, ...props }: InputProps) {
    return (
        <div className={`flex items-center gap-3 ${className}`}>
            <div className="relative flex items-center">
                <input
                    type="checkbox"
                    {...registration}
                    {...props}
                    className="w-5 h-5 rounded-md border-0 bg-[#F9FAFB] text-[#D2FF57] focus:ring-offset-0 focus:ring-2 focus:ring-[#D2FF57] transition-all cursor-pointer checked:bg-[#121410]"
                />
            </div>
            <label className="text-sm font-bold text-[#121410] cursor-pointer select-none">{label}</label>
        </div>
    )
}

export function CheckboxGroup({ label, options, registration, className }: any) {
    return (
        <div className={`space-y-4 ${className}`}>
            <label className="block text-sm font-bold text-[#121410] ml-1 tracking-tight">{label}</label>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {options.map((opt: any, i: number) => (
                    <div key={i} className="flex items-center gap-3 p-3 rounded-2xl bg-[#F9FAFB] hover:bg-white border border-transparent hover:border-slate-100 transition-all shadow-sm">
                        <input
                            type="checkbox"
                            value={opt.value}
                            {...registration}
                            className="w-5 h-5 rounded-lg border-slate-300 text-black focus:ring-[#D2FF57]"
                        />
                        <span className="text-sm font-medium text-[#4B4B4B]">{opt.label}</span>
                    </div>
                ))}
            </div>
        </div>
    )
}
export function RadioInput({ label, registration, value, ...props }: any) {
    return (
        <label className="flex items-center gap-2 cursor-pointer group">
            <div className="relative flex items-center justify-center">
                <input
                    type="radio"
                    value={value}
                    {...registration}
                    {...props}
                    className="appearance-none w-5 h-5 rounded-full border-2 border-slate-200 checked:border-[#6F3FFD] transition-all bg-white cursor-pointer"
                />
                <div className="absolute w-2.5 h-2.5 rounded-full bg-[#6F3FFD] scale-0 transition-transform duration-200 peer-checked:scale-100" style={{ pointerEvents: 'none' }} />
                <style jsx>{`
                    input:checked + div {
                        transform: scale(1);
                    }
                `}</style>
            </div>
            <span className="text-sm font-bold text-[#4B4B4B] group-hover:text-[#121410] transition-colors">{label}</span>
        </label>
    );
}

export function RadioGroup({ label, registration, options, className }: any) {
    return (
        <div className={`space-y-3 ${className}`}>
            <label className="block text-[11px] font-black text-[#121410] tracking-wider uppercase opacity-80 ml-1">{label}</label>
            <div className="flex gap-6 items-center">
                {options.map((opt: any, i: number) => (
                    <RadioInput
                        key={i}
                        label={opt.label}
                        value={opt.value}
                        registration={registration}
                    />
                ))}
            </div>
        </div>
    );
}
