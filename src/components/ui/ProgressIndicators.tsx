import React from 'react';

interface ProgressBarProps {
    currentStep: number;
    totalSteps: number;
    labels?: string[];
}

export function ProgressBar({ currentStep, totalSteps, labels }: ProgressBarProps) {
    const progress = ((currentStep) / (totalSteps - 1)) * 100;

    return (
        <div className="w-full">
            {/* Labels (Optional) */}
            {labels && (
                <div className="flex justify-between mb-4 px-2">
                    {labels.map((label, index) => {
                        const isActive = index <= currentStep;
                        return (
                            <div
                                key={index}
                                className={`text-xs font-bold uppercase tracking-wider transition-colors duration-300 ${isActive ? 'text-[#121410]' : 'text-slate-300'}`}
                            >
                                {label}
                            </div>
                        )
                    })}
                </div>
            )}

            {/* Bar Track */}
            <div className="h-2 w-full bg-[#E5E7EB] rounded-full overflow-hidden relative">
                <div
                    className="h-full bg-[#121410] rounded-full transition-all duration-500 ease-out flex items-center justify-end"
                    style={{ width: `${Math.max(5, progress)}%` }}
                >
                    {/* Glow effect at the tip */}
                    <div className="w-2 h-2 bg-[#D2FF57] rounded-full mr-1 opacity-80 shadow-[0_0_10px_#D2FF57]"></div>
                </div>
            </div>
        </div>
    );
}

interface CompletionDetailProps {
    completedFields: number;
    totalFields: number;
}

export function CompletionCircle({ completedFields, totalFields }: CompletionDetailProps) {
    const percentage = Math.min(100, Math.round((completedFields / totalFields) * 100));
    const radius = 24;
    const circumference = 2 * Math.PI * radius;
    const strokeDashoffset = circumference - (percentage / 100) * circumference;

    return (
        <div className="flex items-center gap-3 bg-white pl-4 pr-2 py-2 rounded-full shadow-[0_2px_15px_rgba(0,0,0,0.05)] border border-slate-100">
            <div className="text-right">
                <span className="block text-xs text-[#8A8A8A] font-medium">Doluluk</span>
                <span className="block text-sm font-bold text-[#121410]">{percentage}%</span>
            </div>
            <div className="relative w-12 h-12 flex items-center justify-center">
                <svg className="transform -rotate-90 w-12 h-12">
                    <circle
                        cx="24"
                        cy="24"
                        r={radius}
                        stroke="#F3F5F7"
                        strokeWidth="5"
                        fill="transparent"
                    />
                    <circle
                        cx="24"
                        cy="24"
                        r={radius}
                        stroke="#D2FF57"
                        strokeWidth="5"
                        fill="transparent"
                        strokeDasharray={circumference}
                        strokeDashoffset={strokeDashoffset}
                        strokeLinecap="round"
                        className="transition-all duration-1000 ease-out"
                    />
                </svg>
            </div>
        </div>
    );
}
