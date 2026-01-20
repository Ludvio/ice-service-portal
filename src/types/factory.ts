export interface PageContext {
    slug: string;
    type: 'product' | 'location' | 'service' | 'article';
    data: Record<string, any>;
    seo: {
        title: string;
        description: string;
    };
    components: ComponentConfig[];
}

export interface ComponentConfig {
    id: string;
    props: Record<string, any>;
}

export interface ServiceFamily {
    id: string;
    name: string;
    slug: string;
    icon: string;
    description: string;
    hero_image: string;
    sub_services: Record<string, SubService>;
    [key: string]: any;
}

export interface SubService {
    id: string;
    name: string;
    slug: string;
    type: 'installation' | 'repair' | 'maintenance' | 'consultation';
    protocol_ref: string;
    meta_title: string;
    hero_hook: string;
    [key: string]: any;
}

export interface FactoryOutput {
    pages: PageContext[];
    sitemap: string[];
}
