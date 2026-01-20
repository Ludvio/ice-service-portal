/**
 * UNIVERSAL HARVESTER ORCHESTRATOR (L00)
 * 
 * This script is the entry point for the Automated Machine.
 * It reads the /docs/logic/INTENT_SEED.json and generates the 
 * Research Blueprint for the Agent to populate PROJECT_DNA.json.
 */

import * as fs from 'fs';
import * as path from 'path';

const INTENT_PATH = path.join(__dirname, '../docs/logic/INTENT_SEED.json');
const DNA_PATH = path.join(__dirname, '../docs/logic/PROJECT_DNA.json');

async function runHarvester() {
    const intent = JSON.parse(fs.readFileSync(INTENT_PATH, 'utf-8'));
    console.log(`🚀 Starting Harvester for Niche: ${intent.niche}`);

    const researchBlueprint = {
        niche: intent.niche,
        tasks: [
            {
                id: "BRAND_HARVEST",
                prompt: `Identify the top 5 brands for ${intent.niche} relevant to ${intent.target_market}. 
                 For each, find: Official Name, Tier (Premium/Budget), Common Error Codes, and a technical hook.`,
                target: "dna.brands"
            },
            {
                id: "PROBLEM_HARVEST",
                prompt: `Find the top 5 technical failures or customer pain points for ${intent.niche}. 
                 For each, find: Name, Symptoms, and the 'Neighborly Engineer' solution.`,
                target: "dna.knowledge_base.problems"
            },
            {
                id: "LEXICON_HARVEST",
                prompt: `Harvest 10 'Power Words' and 5 'Forbidden Jargon' terms for ${intent.niche} that resonate with ${intent.target_market}.`,
                target: "dna.brand_identity.voice_compliance"
            },
            {
                id: "LOCAL_HARVEST",
                prompt: `Research specific environmental or geographic challenges for ${intent.niche} in the target locations.`,
                target: "dna.locations"
            }
        ]
    };

    console.log("📝 Research Blueprint Generated:");
    console.table(researchBlueprint.tasks);

    // In a real autonomous system, this would then trigger 
    // the search_web calls. For now, it serves as the 'Machine Law'
    // that guides the Agent's next 30 actions.
}

runHarvester().catch(console.error);
