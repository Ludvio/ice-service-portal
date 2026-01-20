import React from 'react';
import { Metadata } from 'next';
import { ContentFactory } from '@/lib/dna-factory';

export const metadata: Metadata = {
    alternates: {
        canonical: 'https://ice-service.pl/debug/sitemap',
    },
};

export default function DebugSitemap() {
    const pages = ContentFactory.getAllPages();
    const sortedPages = pages.sort((a, b) => a.slug.localeCompare(b.slug));

    return (
        <div className="p-10 bg-gray-900 min-h-screen text-white font-mono">
            <h1 className="text-2xl text-orange-500 mb-6">🏭 COMBINATORIAL FACTORY OUTPUT</h1>
            <div className="mb-4">
                Total Generated Pages: <span className="font-bold text-xl">{pages.length}</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* COL 1: SERVICES */}
                <div>
                    <h2 className="text-gray-400 border-b border-gray-700 mb-4 sticky top-0 bg-gray-900">SERVICE FAMILY TREE</h2>
                    <ul className="space-y-2">
                        {sortedPages.filter(p => p.type === 'service' && !p.slug.includes('naprawa/')).map(p => (
                            <li key={p.slug} className="flex flex-col">
                                <span className="text-green-400">{p.slug}</span>
                                <span className="text-xs text-gray-500 truncate">{p.seo.title}</span>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* COL 2: COMBINATORIAL (The Explosion) */}
                <div>
                    <h2 className="text-gray-400 border-b border-gray-700 mb-4 sticky top-0 bg-gray-900">COMBINATORIAL (MATRIX)</h2>
                    <ul className="space-y-4">
                        <div>
                            <h3 className="text-sm font-bold text-purple-400 mb-2">BY BRAND</h3>
                            {sortedPages.filter(p => p.slug.includes('/naprawa/') && !p.slug.includes('cieknie')).map(p => (
                                <li key={p.slug} className="text-purple-300 text-sm">
                                    {p.slug}
                                </li>
                            ))}
                        </div>
                        <div>
                            <h3 className="text-sm font-bold text-red-400 mb-2">BY PROBLEM</h3>
                            {sortedPages.filter(p => p.slug.includes('/naprawa/') && (p.slug.includes('cieknie') || p.slug.includes('zapach') || p.slug.includes('halasuje') || p.slug.includes('chlodzi'))).map(p => (
                                <li key={p.slug} className="text-red-300 text-sm">
                                    {p.slug}
                                </li>
                            ))}
                        </div>
                    </ul>
                </div>

                {/* COL 3: ASSETS */}
                <div>
                    <h2 className="text-gray-400 border-b border-gray-700 mb-4 sticky top-0 bg-gray-900">ASSETS (Products/Locs)</h2>
                    <ul className="space-y-2">
                        {sortedPages.filter(p => p.type === 'product').map(p => (
                            <li key={p.slug} className="text-blue-400 text-sm">
                                {p.slug}
                            </li>
                        ))}
                    </ul>
                    <div className="mt-8"></div>
                    <ul className="space-y-2">
                        {sortedPages.filter(p => p.type === 'location').map(p => (
                            <li key={p.slug} className="text-yellow-400 text-sm">
                                {p.slug}
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </div>
    );
}
