import type { IndustryKey, NeedKey, Product, TechKey } from "../types";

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

// One list for both sides: what a team is looking for and what a person can offer. Matching is a direct comparison.
export const NEEDS: { key: NeedKey; label: string; icon: string }[] = [
  { key: "mentorship", label: "Mentorship", icon: "user" },
  { key: "network", label: "Industry network", icon: "share" },
  { key: "technical", label: "Technical advice", icon: "software" },
  { key: "customers", label: "Customer introductions", icon: "mail" },
  { key: "capital", label: "Capital", icon: "coin" },
];
/** What a person can offer, as the onboarding and My info show it: the very same options. */
export const EXPERTISE = NEEDS;
export const needIcon = (k: NeedKey): string => NEEDS.find((n) => n.key === k)?.icon ?? "check";

export const needLabel = (k: NeedKey): string => NEEDS.find((n) => n.key === k)?.label ?? k;
// Shorter words for the card, where the line has to fit beside the pitch.
const SHORT: Record<NeedKey, string> = { mentorship: "mentorship", network: "network", technical: "technical advice", customers: "customer intros", capital: "capital" };
export const needsLine = (p: Product): string => (p.needs ?? []).map((k) => SHORT[k]).join(", ");
