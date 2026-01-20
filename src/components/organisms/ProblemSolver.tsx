import React from 'react';

interface ProblemProps {
    problemName: string;
    symptoms: string[];
    solution: string;
}

export const ProblemSolver = ({ problemName, symptoms, solution }: ProblemProps) => {
    return (
        <section className="p-12 bg-[#1A1A1B] border-y border-orange-600">
            <h2 className="text-3xl font-black text-white uppercase mb-8 tracking-tighter">DIAGNOZA: {problemName}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                <div className="bg-black p-6 border-l-2 border-red-600 font-mono">
                    <h4 className="text-red-600 text-[10px] mb-4 uppercase font-bold tracking-widest">Wykryte objawy:</h4>
                    <ul className="text-gray-400 space-y-2 text-sm italic">
                        {symptoms.map((s, i) => <li key={i}>- {s}</li>)}
                    </ul>
                </div>
                <div className="bg-black p-6 border-l-2 border-green-600 font-mono">
                    <h4 className="text-green-600 text-[10px] mb-4 uppercase font-bold tracking-widest">Inżynieryjne rozwiązanie:</h4>
                    <p className="text-white text-sm">{solution}</p>
                </div>
            </div>
        </section>
    );
};
