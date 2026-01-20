import React from 'react';

type CompetitorRow = {
    feature: string;
    competitorValue: string;
    ourValue: string;
    isWin: boolean;
};

interface TrustTableProps {
    title?: string;
    rows: CompetitorRow[];
    caption?: string;
}

export const TrustTable: React.FC<TrustTableProps> = ({
    title = "PROTOKÓŁ PRZEWAGI OPERACYJNEJ",
    rows,
    caption = "Weryfikacja rygoru technicznego vs Standard rynkowy (2026)."
}) => {
    return (
        <div className="w-full max-w-6xl mx-auto my-32 px-6">
            <div className="glass-card bg-black p-0 border-white/5 shadow-2xl">

                {/* Protocol Header */}
                <div className="p-10 border-b border-white/5 bg-gradient-to-r from-white/5 to-transparent flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
                    <div>
                        <div className="flex items-center gap-3 mb-4">
                            <span className="w-8 h-[2px] bg-[var(--studio-accent)]"></span>
                            <span className="text-[10px] font-mono text-gray-500 uppercase tracking-[0.5em]">System Audit Layer_04</span>
                        </div>
                        <h2 className="text-4xl md:text-5xl font-black text-white">{title}</h2>
                    </div>
                    <div className="text-right">
                        <div className="badge-tech border-[var(--studio-accent)] text-[var(--studio-accent)] mb-2">Authenticated by DNA</div>
                        <div className="text-[10px] font-mono text-gray-600 uppercase">Status: 100% Verifiable</div>
                    </div>
                </div>

                {/* Table Body */}
                <div className="divide-y divide-white/5">
                    {/* Header Strip */}
                    <div className="hidden md:grid grid-cols-12 bg-white/[0.02] border-b border-white/5">
                        <div className="col-span-5 p-4 text-[10px] font-mono text-gray-500 uppercase tracking-widest">Kategoria Rygoru</div>
                        <div className="col-span-3 p-4 text-[10px] font-mono text-gray-500 uppercase tracking-widest">Standard Rynkowy</div>
                        <div className="col-span-4 p-4 text-[10px] font-mono text-[var(--studio-accent)] uppercase tracking-widest font-black">Rygor ICE SERVICE</div>
                    </div>

                    {rows.map((row, idx) => (
                        <div key={idx} className="grid grid-cols-1 md:grid-cols-12 group hover:bg-white/[0.01] transition-colors">
                            {/* Category */}
                            <div className="col-span-1 md:col-span-5 p-8 flex flex-col justify-center">
                                <span className="text-[10px] font-mono text-gray-600 uppercase mb-1">Parametr {idx + 1}</span>
                                <span className="text-lg font-black text-white tracking-wide">{row.feature}</span>
                            </div>

                            {/* Standard */}
                            <div className="col-span-1 md:col-span-3 p-8 border-l border-white/5 flex items-center">
                                <span className="text-sm text-gray-600 line-through opacity-40 italic">{row.competitorValue}</span>
                            </div>

                            {/* ICE Rygor */}
                            <div className="col-span-1 md:col-span-4 p-8 border-l-2 border-[var(--studio-accent)] bg-[var(--studio-accent)]/5 flex items-center relative overflow-hidden">
                                <div className="absolute top-0 right-0 p-2 opacity-5">
                                    <svg className="w-24 h-24" fill="currentColor" viewBox="0 0 24 24"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" /></svg>
                                </div>
                                <div className="flex items-start gap-4 z-10">
                                    <div className="mt-1 w-4 h-4 bg-[var(--studio-accent)] flex-shrink-0"></div>
                                    <span className="text-sm font-bold text-white leading-relaxed">{row.ourValue}</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Protocol Footer */}
                <div className="p-6 bg-white/[0.02] border-t border-white/5 flex justify-between items-center">
                    <p className="text-[10px] font-mono text-gray-600 uppercase tracking-[0.3em]">
                        {caption}
                    </p>
                    <div className="flex gap-1">
                        <div className="w-1 h-1 bg-green-500 animate-pulse"></div>
                        <span className="text-[9px] font-mono text-green-500 uppercase">Integrity_Secure</span>
                    </div>
                </div>
            </div>
        </div>
    );
};
