import type { Fundraising, IndustryKey, NeedKey, TeamMember, TechKey } from "../types";

// Sample asks for the 16 demo products. They are made up for the demo: real teams fill this in themselves.
export const SAMPLE_NEEDS: Record<string, { needs: NeedKey[]; fundraising?: Fundraising }> = {
  "circadian-labs": { needs: ["mentorship", "network", "technical"], fundraising: { round: "Pre-seed", want: "both", amount: "$250K", use: "A first clinical study and a pilot site" } },
  "graphene-hall": { needs: ["technical", "customers"] },
  ontbi: { needs: ["mentorship", "network"] },
  falcon: { needs: ["customers", "network"] },
  "cns-immune": { needs: ["mentorship", "technical"] },
  "hf-digital-twins": { needs: ["network", "customers", "capital"], fundraising: { round: "Seed", want: "capital", amount: "$1M", use: "Hiring two engineers and a hospital pilot" } },
  "clinical-sentinel": { needs: ["customers", "network", "mentorship"], fundraising: { round: "Pre-seed", want: "mentorship" } },
  "cnt-solar": { needs: ["technical", "mentorship"] },
  "ai-compliance": { needs: ["customers", "mentorship"] },
  "viewport-shield": { needs: ["technical", "network"] },
  "continuous-lhmf": { needs: ["technical", "mentorship"] },
  "er-guide": { needs: ["network", "customers"] },
  kinema: { needs: ["customers", "mentorship", "capital"], fundraising: { round: "Pre-seed", want: "both", amount: "$400K", use: "A second clinic rollout" } },
  aisleadvisor: { needs: ["customers", "mentorship"] },
  "in-pixel": { needs: ["technical", "network"] },
  "fly-surgical": { needs: ["customers", "mentorship"] },
};

/** Every student has a LinkedIn mark (people sign in with it). The demo has no real profiles, so each link goes to the
 *  LinkedIn home page. Faculty advisors get none. */
export const withSampleLinks = (id: string, team: TeamMember[]): TeamMember[] => {
  let n = 0;
  return team.map((m) => {
    if (/Faculty|Professor/.test(m.role)) return m;
    const hobbies = SAMPLE_HOBBIES[id]?.[n++];
    return { ...m, linkedin: "https://www.linkedin.com/", ...(hobbies ? { hobbies } : {}) };
  });
};

/** MADE-UP sample text for the demo, in the team's voice. Real teams write their own in the product form. */
export const SAMPLE_WHY: Record<string, string> = {
  kinema: "Residents told us how much their feedback depends on who happens to be in the room. We want every trainee to get clear, honest feedback on every case, not only the lucky ones.",
  "circadian-labs": "A lot of patients who need sleep help cannot swallow pills, and the options for them have barely changed in years. We think a patch that works on a schedule can give them back their nights.",
  "clinical-sentinel": "Hospitals are about to let AI agents act inside the patient record. We want someone independent standing between what an agent decides and what lands in the chart.",
  "hf-digital-twins": "Heart failure patients are admitted again and again for problems that were visible weeks earlier. We want their doctors to see it coming without putting anything in the patient.",
};

/** MADE-UP sample hobbies, in the order of the students on each team (faculty are skipped). */
const SAMPLE_HOBBIES: Record<string, string[]> = {
  kinema: ["Pickup basketball and cooking", "Long-distance running"],
  "circadian-labs": ["Hiking, baking sourdough", "Film photography"],
  "clinical-sentinel": ["Chess", "Cycling", "Board games"],
};

/** Technology and industry tags for the 16 demo products (made up from their one-line descriptions, for the demo). */
export const SAMPLE_TAGS: Record<string, { tech: TechKey[]; industries: IndustryKey[] }> = {
  "circadian-labs": { tech: ["hardware"], industries: ["healthcare", "pharma"] },
  "graphene-hall": { tech: ["hardware"], industries: ["technology"] },
  ontbi: { tech: ["software"], industries: ["healthcare"] },
  falcon: { tech: ["hardware"], industries: ["aerospace"] },
  "cns-immune": { tech: [], industries: ["pharma"] },
  "hf-digital-twins": { tech: ["software"], industries: ["healthcare"] },
  "clinical-sentinel": { tech: ["software"], industries: ["healthcare"] },
  "cnt-solar": { tech: ["hardware"], industries: ["energy", "aerospace"] },
  "ai-compliance": { tech: ["software"], industries: ["media"] },
  "viewport-shield": { tech: ["hardware"], industries: ["technology"] },
  "continuous-lhmf": { tech: ["software"], industries: ["healthcare"] },
  "er-guide": { tech: ["software"], industries: ["healthcare"] },
  kinema: { tech: ["software", "hardware"], industries: ["healthcare"] },
  aisleadvisor: { tech: ["software"], industries: ["commerce", "healthcare"] },
  "in-pixel": { tech: ["hardware"], industries: ["aerospace", "technology"] },
  "fly-surgical": { tech: ["software"], industries: ["healthcare"] },
};
