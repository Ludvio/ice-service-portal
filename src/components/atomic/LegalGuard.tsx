import React from 'react';

export const LegalGuard = () => {
    return (
        <div className="bg-red-900/10 border-l-4 border-red-600 p-4 my-6 text-[11px] font-mono uppercase tracking-widest text-red-100">
            <p className="font-bold mb-1">ZGODNOŚĆ Z ROZPORZĄDZENIEM F-GAZ:</p>
            <p>
                Cena zawiera produkt z 8% VAT. Zakup możliwy wyłącznie z usługą montażu przez podmiot posiadający certyfikat F-GAZ.
                ICE SERVICE (Certyfikat FGAZ-O/17/00000/00) zapewnia pełną zgodność prawną operacji.
            </p>
        </div>
    );
};
