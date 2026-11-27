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

/** Sample LinkedIn links point to the LinkedIn home page: the demo has no real profiles. */
export const SAMPLE_LINKEDIN_FOR = new Set(["circadian-labs", "clinical-sentinel", "kinema"]);
export const withSampleLinks = (id: string, team: TeamMember[]): TeamMember[] =>
  SAMPLE_LINKEDIN_FOR.has(id) ? team.map((m) => (/Faculty|Professor/.test(m.role) ? m : { ...m, linkedin: "https://www.linkedin.com/" })) : team;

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
