import React from 'react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

interface IndustrialButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary';
    isLoading?: boolean;
}

export const IndustrialButton: React.FC<IndustrialButtonProps> = ({
    children,
    className,
    variant = 'primary',
    isLoading,
    ...props
}) => {
    const variants = {
        primary: "btn-premium-primary",
        secondary: "btn-premium-secondary"
    };

    return (
        <button
            className={cn(
                "btn-premium group",
                variants[variant],
                isLoading && "opacity-50 cursor-wait",
                className
            )}
            disabled={isLoading}
            {...props}
        >
            {/* Corner Guards */}
            <div className="absolute top-2 left-2 w-1 h-1 bg-black/20 group-hover:bg-black/40"></div>
            <div className="absolute top-2 right-2 w-1 h-1 bg-black/20 group-hover:bg-black/40"></div>
            <div className="absolute bottom-2 left-2 w-1 h-1 bg-black/20 group-hover:bg-black/40"></div>
            <div className="absolute bottom-2 right-2 w-1 h-1 bg-black/20 group-hover:bg-black/40"></div>

            <span className="relative z-10 flex items-center gap-2">
                {isLoading ? "CALCULATING..." : children}
                {!isLoading && (
                    <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                )}
            </span>
        </button>
    );
};
