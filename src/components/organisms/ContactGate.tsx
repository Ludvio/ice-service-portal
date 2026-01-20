import React from 'react';

export const ContactGate = ({ title = "ZAMÓW AUDYT INŻYNIERSKI" }) => {
    return (
        <section className="bg-orange-600 p-12 text-center text-white border-y border-black">
            <h2 className="text-3xl font-black uppercase tracking-tighter mb-4">{title}</h2>
            <p className="text-sm font-mono uppercase mb-8 opacity-80 italic">Płacisz tylko wtedy, gdy poczujesz chłód. Zero zaliczki.</p>
            <div className="flex flex-col md:flex-row justify-center gap-4">
                <a href="tel:+48123456789" className="bg-black text-white px-8 py-4 font-bold hover:bg-engine-gray transition-all">
                    +48 123 456 789
                </a>
                <button className="border-2 border-black text-black px-8 py-4 font-bold hover:bg-white transition-all">
                    WYŚLIJ PROJEKT / RZUT DOMU
                </button>
            </div>
        </section>
    );
};
