import React from 'react';

interface LocalProps {
    city: string;
    region_id: string;
    context_hook: string;
}

export const LocalContext = ({ city, region_id, context_hook }: LocalProps) => {
    return (
        <div className="p-8 bg-black border-2 border-orange-600 my-10">
            <div className="flex justify-between items-start mb-6">
                <h3 className="text-2xl font-black uppercase text-white tracking-widest">REGION: {city} / {region_id}</h3>
                <span className="text-orange-600 font-mono">[ VERIFIED_LOCAL_DATA ]</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-6 font-mono">
                {context_hook}
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 border-t border-gray-800 pt-6">
                <div className="text-[10px] text-gray-500 uppercase">Dojazd: 15-30min</div>
                <div className="text-[10px] text-gray-500 uppercase">Wizja Lokalna: 0 PLN</div>
                <div className="text-[10px] text-gray-500 uppercase">Ekipa: Skawina Central</div>
                <div className="text-[10px] text-gray-500 uppercase">Serwis: 24h/Małopolska</div>
            </div>
        </div>
    );
};
