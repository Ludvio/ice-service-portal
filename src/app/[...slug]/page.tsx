/* eslint-disable @typescript-eslint/no-explicit-any */
import { Metadata } from 'next';
import { ContentFactory } from '@/lib/dna-factory';
import { notFound } from 'next/navigation';
import { HeroSplit } from '@/components/organisms/HeroSplit';
import { TrustTable } from '@/components/molecular/TrustTable';
import { ProcessTimeline } from '@/components/organisms/ProcessTimeline';
import { TechSpecGrid } from '@/components/molecular/TechSpecGrid';
import { ComponentConfig } from '@/types/factory';

export async function generateMetadata({ params }: { params: { slug: string[] } }): Promise<Metadata> {
    const slugPath = '/' + params.slug.join('/');
    return {
        alternates: {
            canonical: `https://ice-service.pl${slugPath}`,
        },
    };
}

export default function DynamicPage({ params }: { params: { slug: string[] } }) {
    const slugPath = '/' + params.slug.join('/');
    const pages = ContentFactory.getAllPages();
    const page = pages.find(p => p.slug === slugPath);

    if (!page) {
        notFound();
    }

    return (
        <main className="min-h-screen bg-[var(--industry-black)] text-white">
            {page.components.map((comp: ComponentConfig, idx: number) => {
                switch (comp.id) {
                    case 'GL01_HERO_SPLIT':
                        return <HeroSplit key={idx} title={(comp.props as any).title} subtitle={(comp.props as any).subtitle} badge={(comp.props as any).badge} technicalMeta={(comp.props as any).technicalMeta} />;
                    case 'TRST04_COMPARISON':
                        // eslint-disable-next-line @typescript-eslint/no-explicit-any
                        return <TrustTable key={idx} {...(comp.props as any)} />;
                    case 'PROC02_TIMELINE':
                        // eslint-disable-next-line @typescript-eslint/no-explicit-any
                        return <ProcessTimeline key={idx} {...(comp.props as any)} />;
                    case 'TECH01_SPEC_GRID':
                        // eslint-disable-next-line @typescript-eslint/no-explicit-any
                        return <TechSpecGrid key={idx} {...(comp.props as any)} />;
                    default:
                        return (
                            <div key={idx} className="p-20 text-center border border-dashed border-gray-800 text-gray-700">
                                <span className="text-[10px] font-mono">MISSING_COMPONENT: {comp.id}</span>
                            </div>
                        );
                }
            })}

            {/* FACTORY FOOTER */}
            <footer className="p-10 border-t border-[var(--industry-gray-mid)] bg-black/50 backdrop-blur-md">
                <div className="max-w-6xl mx-auto flex justify-between items-center text-[10px] font-mono text-gray-700 uppercase tracking-widest">
                    <span>ICE CORE ENGINE v2.0 {"//"} SOVEREIGN_MODE</span>
                    <span>SLUG: {page.slug} {"//"} TYPE: {page.type}</span>
                </div>
            </footer>
        </main>
    );
}
