/* eslint-disable @typescript-eslint/no-explicit-any */
import { PageContext, ServiceFamily, SubService } from '@/types/factory';
import projectDna from '../../../docs/logic/PROJECT_DNA.json';

interface ProjectDNA {
    products: Record<string, any>;
    locations: any[];
    service_families: Record<string, ServiceFamily>;
    brands: Record<string, any>;
    knowledge_base: {
        problems: any[];
    };
    service_combinations: Record<string, any>;
    service_protocols: Record<string, any>;
}

const DNA = projectDna as unknown as ProjectDNA;

export class ContentFactory {

    static getAllPages(): PageContext[] {
        const productPages = this.getAllProductPages();
        const locationPages = this.getAllLocationPages();
        const servicePages = this.getAllServicePages();
        const combinatorialPages = this.getCombinatorialPages();

        return [...productPages, ...locationPages, ...servicePages, ...combinatorialPages];
    }

    static getAllServicePages(): PageContext[] {
        const pages: PageContext[] = [];

        Object.values(DNA.service_families).forEach((family) => {
            pages.push({
                slug: `/${family.slug}`,
                type: 'service',
                data: family,
                seo: {
                    title: `${family.name} Kraków | ICE SERVICE`,
                    description: family.description
                },
                components: [
                    {
                        id: "GL01_HERO_SPLIT",
                        props: {
                            title: family.name,
                            subtitle: family.description,
                            badge: "DYWIZJA HVAC",
                            technicalMeta: ["Verifiable Code: " + family.id.toUpperCase(), "Auth: Piotr Małek"]
                        }
                    },
                    {
                        id: "PROC02_TIMELINE",
                        props: {
                            title: "NASZA FILOZOFIA PRACY",
                            steps: Object.values(family.sub_services).map(s => ({
                                title: s.name,
                                description: s.hero_hook,
                                tooling: [s.type.toUpperCase()]
                            }))
                        }
                    }
                ]
            });

            Object.values(family.sub_services).forEach((subService) => {
                pages.push(this.createSubServicePage(family, subService));
            });
        });

        return pages;
    }

    private static createSubServicePage(family: ServiceFamily, sub: SubService): PageContext {
        const protocol = DNA.service_protocols[sub.protocol_ref] || {};

        return {
            slug: `/${family.slug}/${sub.slug}`,
            type: 'service',
            data: sub,
            seo: { title: sub.meta_title, description: sub.hero_hook },
            components: [
                {
                    id: "GL01_HERO_SPLIT",
                    props: {
                        title: sub.name,
                        subtitle: sub.hero_hook,
                        badge: family.name
                    }
                },
                {
                    id: "TRST04_COMPARISON",
                    props: {
                        title: "RYGOR VS STANDARD",
                        rows: [
                            { feature: "Metoda", competitorValue: "Wróżenie z metrażu", ourValue: protocol.method || "Inżynieryjny bilans mocy", isWin: true },
                            { feature: "Czystość", competitorValue: "Odkurzacz domowy", ourValue: "Hilti Class M Vacuuming", isWin: true },
                            { feature: "Finanse", competitorValue: "Zaliczka przed montażem", ourValue: "Zero Zaliczki (Płatność po efekcie)", isWin: true }
                        ]
                    }
                }
            ]
        };
    }

    static getAllProductPages(): PageContext[] {
        return Object.values(DNA.products).map((product: any) => ({
            slug: `/urzadzenia/${product.model.toLowerCase()}`,
            type: 'product',
            data: product,
            seo: { title: `${product.brand} ${product.model}`, description: product.engineer_verdict },
            components: [
                {
                    id: "GL01_HERO_SPLIT",
                    props: {
                        title: `${product.brand} ${product.model}`,
                        subtitle: product.engineer_verdict,
                        badge: "WERDYKT INŻYNIERA"
                    }
                },
                {
                    id: "TECH01_SPEC_GRID",
                    props: {
                        specs: [
                            { label: "SEER", value: product.specs.seer, unit: "W/W", description: "Seasonal Efficiency" },
                            { label: "KLASA", value: product.specs.energy_class, description: "Energy Class" },
                            { label: "CIŚNIENIE", value: product.specs.noise_dba_min, unit: "dB(A)", description: "Quiet Mode" },
                            { label: "GWARANCJA", value: product.specs.warranty_years, unit: "LAT", description: "Full coverage" }
                        ]
                    }
                }
            ]
        }));
    }

    static getAllLocationPages(): PageContext[] {
        return DNA.locations.map((loc: any) => ({
            slug: `/montaz-klimatyzacji-${loc.id}`,
            type: 'location',
            data: loc,
            seo: { title: `Klimatyzacja ${loc.name}`, description: loc.local_hook },
            components: [
                { id: "GL01_HERO_SPLIT", props: { title: `Klimatyzacja ${loc.name}`, subtitle: loc.local_hook, badge: `REGION: ${loc.id.toUpperCase()}` } }
            ]
        }));
    }

    static getCombinatorialPages(): PageContext[] {
        const pages: PageContext[] = [];
        const brands = Object.values(DNA.brands);
        const problems = DNA.knowledge_base.problems || [];

        // 1. Brand Repair Pages (/naprawa/samsung)
        brands.forEach(brand => {
            pages.push({
                slug: `/naprawa/${brand.id}`,
                type: 'service',
                data: brand,
                seo: { title: `Naprawa Klimatyzacji ${brand.name}`, description: brand.meta_hook },
                components: [
                    {
                        id: "GL01_HERO_SPLIT",
                        props: {
                            title: `Naprawa ${brand.name}`,
                            subtitle: brand.description,
                            badge: "AUTORYZOWANY SERWIS"
                        }
                    },
                    {
                        id: "TECH01_SPEC_GRID",
                        props: {
                            specs: brand.common_errors.map((err: string) => ({
                                label: "BŁĄD",
                                value: err,
                                description: "Znana usterka"
                            }))
                        }
                    }
                ]
            });
        });

        // 2. Problem Solver Pages (/naprawa/cieknie-woda)
        problems.forEach((problem: any) => {
            pages.push({
                slug: `/naprawa/${problem.slug}`,
                type: 'problem',
                data: problem,
                seo: { title: `${problem.name} - Szybka Pomoc`, description: problem.solution_hook },
                components: [
                    {
                        id: "GL01_HERO_SPLIT",
                        props: {
                            title: problem.name,
                            subtitle: problem.solution_hook,
                            badge: "POGOTOWIE TECHNICZNE",
                            technicalMeta: ["Diagnoza: " + problem.service_ref]
                        }
                    },
                    {
                        id: "PROC02_TIMELINE",
                        props: {
                            title: "PLAN NAPRAWY",
                            steps: [
                                { title: "Diagnoza", description: "Weryfikacja przyczyny (np. zatkany odpływ)", tooling: ["KAMERA ENDOSKOPOWA"] },
                                { title: "Eliminacja", description: "Usunięcie usterki zgodnie ze standardem producenta", tooling: ["SERWIS"] },
                                { title: "Testy", description: "Próba szczelności i odpływu", tooling: ["WODA TESTOWA"] }
                            ]
                        }
                    }
                ]
            });
        });

        return pages;
    }
}
