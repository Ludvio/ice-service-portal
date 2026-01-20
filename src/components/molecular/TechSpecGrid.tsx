import React from 'react';

interface SpecItem {
    label: string;
    value: string | number;
    unit?: string;
    description?: string;
}

interface TechSpecGridProps {
    specs: SpecItem[];
    title?: string;
}

export const TechSpecGrid: React.FC<TechSpecGridProps> = ({ specs, title = "SPECYFIKACJA LABORATORYJNA" }) => {
    return (
        <div className="w-full my-24">
            <div className="flex items-center gap-4 mb-12">
                <h3 className="text-2xl font-black text-white tracking-widest">{title}</h3>
                <div className="h-px flex-grow bg-white/5"></div>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-white/5 border border-white/5">
                {specs.map((spec, i) => (
                    <div key={i} className="bg-[var(--studio-black)] p-10 hover:bg-white/[0.02] transition-colors group relative overflow-hidden">

                        {/* Background Data Matrix Snippet */}
                        <div className="absolute -bottom-2 -right-2 text-[60px] font-black text-white/[0.02] pointer-events-none select-none italic tracking-tighter">
                            {i + 1}
                        </div>

                        <span className="text-[10px] font-mono text-gray-600 uppercase block mb-4 tracking-[0.4em]">{spec.label}</span>

                        <div className="flex items-baseline gap-2">
                            <span className="text-4xl font-black text-white group-hover:text-[var(--studio-accent)] transition-colors tracking-tighter">
                                {spec.value}
                            </span>
                            {spec.unit && (
                                <span className="text-xs font-mono text-gray-600 uppercase font-bold">{spec.unit}</span>
                            )}
                        </div>

                        {spec.description && (
                            <p className="text-[10px] text-gray-500 mt-6 font-mono uppercase leading-relaxed tracking-widest opacity-60 group-hover:opacity-100 transition-opacity">
                                {"//"} {spec.description}
                            </p>
                        )}

                        {/* Accent Hover Line */}
                        <div className="absolute bottom-0 left-0 w-0 h-1 bg-[var(--studio-accent)] group-hover:w-full transition-all duration-300"></div>
                    </div>
                ))}
            </div>
        </div>
    );
};
