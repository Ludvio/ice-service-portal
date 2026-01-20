import React from 'react';

interface ProcessStep {
    id: string;
    title: string;
    description: string;
    tooling?: string[];
}

interface ProcessTimelineProps {
    steps: ProcessStep[];
    title?: string;
}

export const ProcessTimeline: React.FC<ProcessTimelineProps> = ({
    steps,
    title = "PROTOKÓŁ INSTALACYJNY"
}) => {
    return (
        <section className="py-32 bg-[var(--studio-black)] relative">

            {/* Background Blueprints Overlay */}
            <div className="absolute inset-0 opacity-[0.03] pointer-events-none overflow-hidden flex items-center justify-center">
                <div className="text-[30vw] font-black uppercase text-white leading-none rotate-90 scale-150">ENGINEER</div>
            </div>

            <div className="max-w-5xl mx-auto px-6 relative z-10">
                <div className="mb-32">
                    <div className="flex items-center gap-6 mb-6">
                        <span className="badge-tech">Seq_ID: 1996-2026</span>
                        <div className="h-px flex-grow bg-white/10"></div>
                    </div>
                    <h2 className="text-6xl md:text-8xl font-black text-white">{title}</h2>
                </div>

                <div className="relative border-l-2 border-white/5 pl-12 md:pl-24 space-y-32">
                    {steps.map((step, idx) => (
                        <div key={idx} className="relative group">

                            {/* Point Marker */}
                            <div className="absolute -left-[53px] md:-left-[101px] top-0 flex items-center justify-center">
                                <div className="w-10 h-10 md:w-12 md:h-12 bg-black border-2 border-white/10 flex items-center justify-center group-hover:border-[var(--studio-accent)] transition-colors">
                                    <span className="text-xs font-mono font-bold text-gray-500 group-hover:text-white transition-colors">
                                        {(idx + 1).toString().padStart(2, '0')}
                                    </span>
                                </div>
                            </div>

                            {/* Content Card */}
                            <div className="glass-card bg-transparent border-0 p-0 hover:translate-x-4 transition-transform duration-500">
                                <div className="flex flex-col md:flex-row gap-12 items-start">
                                    <div className="flex-grow">
                                        <h3 className="text-3xl font-black text-white mb-6 group-hover:text-[var(--studio-accent)] transition-colors tracking-tight">
                                            {step.title}
                                        </h3>
                                        <p className="text-lg text-gray-500 font-light leading-relaxed max-w-2xl">
                                            {step.description}
                                        </p>
                                    </div>

                                    {step.tooling && (
                                        <div className="flex flex-col gap-2 min-w-[140px]">
                                            <span className="text-[10px] font-mono text-gray-700 uppercase mb-2 tracking-widest">Protocol Required:</span>
                                            {step.tooling.map((tool, ti) => (
                                                <div key={ti} className="badge-tech border-white/5 bg-transparent whitespace-nowrap">
                                                    {tool}
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            </div>

                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};
