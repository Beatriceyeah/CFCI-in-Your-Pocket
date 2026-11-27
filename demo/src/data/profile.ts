import type { ExpertiseKey, IndustryKey, NeedKey, Product, TechKey } from "../types";

export const EXPERTISE: { key: ExpertiseKey; label: string; icon: string }[] = [
  { key: "product", label: "Product", icon: "list" },
  { key: "engineering", label: "Engineering", icon: "software" },
  { key: "go_to_market", label: "Getting to customers", icon: "share" },
  { key: "fundraising", label: "Fundraising", icon: "coin" },
  { key: "regulatory", label: "Regulation and compliance", icon: "info" },
  { key: "operations", label: "Operations", icon: "refresh" },
  { key: "connections", label: "Introductions and network", icon: "user" },
];

// Two separate questions, each a list of the same kind of thing: what a product is built from (technology) and the
// industry it serves. Products carry both tags (see data/teamNeeds.ts), so matching is exact, not guessed from text.
export const TECH: { key: TechKey; label: string; blurb: string; icon: string }[] = [
  { key: "software", label: "Software", blurb: "Apps, platforms, AI", icon: "software" },
  { key: "hardware", label: "Hardware", blurb: "Devices, sensors, materials", icon: "hardware" },
];

export const INDUSTRIES: { key: IndustryKey; label: string; blurb: string; icon: string }[] = [
  { key: "healthcare", label: "Healthcare", blurb: "Hospitals, clinics and patient care", icon: "health" },
  { key: "pharma", label: "Pharma and biotech", blurb: "Drugs, therapies and life sciences", icon: "research" },
  { key: "energy", label: "Energy and climate", blurb: "Solar, storage and clean tech", icon: "bolt" },
  { key: "aerospace", label: "Aerospace and defense", blurb: "Drones, satellites and sensing", icon: "plane" },
  { key: "media", label: "Media and gaming", blurb: "Studios, content and entertainment", icon: "film" },
  { key: "commerce", label: "Commerce and retail", blurb: "Stores, shopping and consumer goods", icon: "cart" },
  { key: "finance", label: "Finance and investing", blurb: "Banking, funds and fintech", icon: "coin" },
  { key: "technology", label: "Computing and electronics", blurb: "Chips, quantum and instruments", icon: "monitor" },
];

export const NEEDS: { key: NeedKey; label: string }[] = [
  { key: "mentorship", label: "Mentorship" },
  { key: "network", label: "Industry network" },
  { key: "technical", label: "Technical advice" },
  { key: "customers", label: "Customer introductions" },
  { key: "capital", label: "Capital" },
];

export const needLabel = (k: NeedKey): string => NEEDS.find((n) => n.key === k)?.label ?? k;
// Shorter words for the card, where the line has to fit beside the pitch.
const SHORT: Record<NeedKey, string> = { mentorship: "mentorship", network: "network", technical: "technical advice", customers: "customer intros", capital: "capital" };
export const needsLine = (p: Product): string => (p.needs ?? []).map((k) => SHORT[k]).join(", ");

/** The need each kind of expertise or help can meet. */
export const EXPERTISE_MEETS: Record<ExpertiseKey, NeedKey[]> = {
  product: ["mentorship"],
  engineering: ["technical"],
  go_to_market: ["customers"],
  fundraising: ["capital", "mentorship"],
  regulatory: ["technical", "mentorship"],
  operations: ["mentorship"],
  connections: ["network", "customers"],
};
