import React from 'react';
import Image from 'next/image';
import { IndustrialButton } from '@/components/atomic/IndustrialButton';

interface HeroSplitProps {
    title: string;
    subtitle: string;
    badge?: string;
    technicalMeta?: string[];
}

export const HeroSplit: React.FC<HeroSplitProps> = ({
    title,
    subtitle,
    badge = "Rygor Inżynieryjny 2026",
    technicalMeta = ["Precision: 0.01mm", "Auth No: 284/SKW", "Est. 1996"]
}) => {
    return (
        <section className="relative w-full min-h-[95vh] flex flex-col lg:flex-row bg-[var(--studio-black)] overflow-hidden">

            {/* Background Atmosphere */}
            <div className="absolute inset-0 opacity-20 pointer-events-none">
                <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_20%_30%,rgba(255,107,0,0.1)_0%,transparent_50%)]"></div>
            </div>

            {/* CONTENT REGION */}
            <div className="relative z-10 w-full lg:w-1/2 flex flex-col justify-center px-6 md:px-24 py-24">

                <div className="space-y-12">
                    <div className="inline-flex items-center gap-4">
                        <span className="badge-tech">{badge}</span>
                        <div className="flex gap-1">
                            <div className="w-1 h-1 bg-[var(--studio-accent)] animate-pulse"></div>
                            <div className="w-1 h-1 bg-[var(--studio-accent)] animate-pulse delay-75"></div>
                            <div className="w-1 h-1 bg-[var(--studio-accent)] animate-pulse delay-150"></div>
                        </div>
                    </div>

                    <h1 className="text-7xl md:text-9xl font-black leading-[0.85] tracking-tight text-white industrial-glow">
                        {title.split(' ').map((word, i) => (
                            <span key={i} className="block">{word}</span>
                        ))}
                    </h1>

                    <p className="text-xl md:text-2xl text-gray-400 font-light border-l-2 border-[var(--studio-accent)] pl-10 leading-relaxed max-w-xl">
                        {subtitle}
                    </p>

                    <div className="flex flex-wrap gap-6 pt-10">
                        <IndustrialButton variant="primary">
                            Zamów Audyt 0zł
                        </IndustrialButton>
                        <IndustrialButton variant="secondary">
                            Zasoby Techniczne
                        </IndustrialButton>
                    </div>

                    {/* Metadata Strip */}
                    <div className="flex gap-10 pt-16 mt-16 border-t border-white/5 opacity-40">
                        {technicalMeta.map((meta, i) => (
                            <div key={i} className="flex flex-col">
                                <span className="text-[9px] font-mono uppercase font-bold tracking-[0.2em] mb-1">Dct_Proc</span>
                                <span className="text-xs font-mono font-bold text-white">{meta}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* VISUAL REGION (The Supercar Studio) */}
            <div className="relative w-full lg:w-1/2 bg-[#080809] flex items-center justify-center p-6 lg:p-12 overflow-hidden">
                <div className="relative w-full h-full max-w-4xl aspect-square lg:aspect-auto flex items-center justify-center">

                    {/* The Generated Luxury Image Frame */}
                    <div className="relative w-full h-full glass-card border-white/10 group">
                        {/* Scanline animation */}
                        <div className="absolute inset-0 scanline z-20 pointer-events-none"></div>

                        {/* Placeholder for the generated image - we will use the actual image here */}
                        <Image
                            src="https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?auto=format&fit=crop&q=80&w=2070"
                            alt="Engineering Studio"
                            fill
                            className="object-cover opacity-60 grayscale group-hover:grayscale-0 group-hover:opacity-80 transition-all duration-700 scale-110 group-hover:scale-100"
                            unoptimized
                        />

                        {/* Architectural Overlay */}
                        <div className="absolute inset-0 flex items-center justify-center pointer-events-none border-4 border-white/5 m-4">
                            <div className="w-full h-px bg-white/10"></div>
                            <div className="h-full w-px bg-white/10 absolute"></div>
                        </div>

                        {/* Floating Tech Labels */}
                        <div className="absolute bottom-10 left-10 badge-tech backdrop-blur-md opacity-0 group-hover:opacity-100 transition-opacity">
                            CORE_UNIT_04_ACTIVE
                        </div>
                    </div>

                    {/* Industrial Frame Accents */}
                    <div className="absolute -top-4 -right-4 w-24 h-24 border-t-2 border-r-2 border-[var(--studio-accent)] opacity-20"></div>
                    <div className="absolute -bottom-4 -left-4 w-24 h-24 border-b-2 border-l-2 border-[var(--studio-accent)] opacity-20"></div>
                </div>
            </div>

        </section>
    );
};
