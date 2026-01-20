/**
 * THE TYPE LAW: Central source of truth for all Frontend Data structures.
 * Based on Factory Layer 16 (Components) & Layer 09 (Schemas).
 */

export interface ProductSpec {
    label: string;
    value: string | number;
    unit?: string;
}

export interface ProductDNA {
    id: string;
    model: string;
    brand: string;
    specs: {
        seer: number;
        scop: number;
        noise_dba_min: number;
    };
    engineer_verdict: string;
    features: string[];
}

export interface LocationDNA {
    id: string;
    name: string;
    local_hook: string;
    main_problem: string;
    zip_codes: string[];
    case_study_recent: string;
}

export interface BrandTokens {
    primary_color: string;
    radius: string;
    forbidden_words: string[];
}
