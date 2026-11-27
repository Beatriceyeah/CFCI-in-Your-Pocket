import { INDUSTRIES, needLabel } from "../data/profile";
import type { ExpertiseKey, IndustryKey, NeedKey, Product, RoleKey, TechKey } from "../types";
import { isFeatured } from "./order";

/** What the feed knows about the viewer. Everything is optional: an empty profile ranks by recency and featuring. */
export interface MatchProfile {
  tech: TechKey[];
  industries: IndustryKey[];
  expertise: ExpertiseKey[];
  roles: RoleKey[];
}
export const EMPTY_MATCH: MatchProfile = { tech: [], industries: [], expertise: [], roles: [] };

/** Points each factor can add. Tune the feed here, nowhere else. */
export const WEIGHTS = {
  industry: 30,
  tech: 10,
  expertise: 25,
  featured: 15,
  updatedSinceSeen: 10,
  recency: 10,
} as const;
const RECENCY_DAYS = 60;

/** The needs this viewer could meet, from their expertise (and, for investors, capital). */
export function needsMet(p: Product, profile: MatchProfile): NeedKey[] {
  const offered = new Set<NeedKey>([
    ...profile.expertise,
    ...(profile.roles.includes("investor") ? (["capital"] as NeedKey[]) : []),
  ]);
  return (p.needs ?? []).filter((n) => offered.has(n));
}

export function industriesMatched(p: Product, profile: MatchProfile): string[] {
  return INDUSTRIES.filter((i) => profile.industries.includes(i.key) && (p.industries ?? []).includes(i.key)).map((i) => i.label);
}

export const techMatches = (p: Product, profile: MatchProfile): boolean => (p.tech ?? []).some((t) => profile.tech.includes(t));

export interface MatchPart {
  key: "industry" | "tech" | "expertise" | "featured" | "updated" | "recency";
  label: string;
  /** What matched, in plain words. */
  note: string;
  points: number;
  max: number;
}

export interface Match {
  score: number;
  /** The highest score a product can get. */
  max: number;
  /** One plain line saying why this product is here, or empty when nothing in the profile matched. */
  reason: string;
  /** Every factor with the points it gave, so the order can be explained. */
  parts: MatchPart[];
}

export function matchScore(
  p: Product,
  profile: MatchProfile,
  { updatedSinceSeen = false, now = Date.now() }: { updatedSinceSeen?: boolean; now?: number } = {},
): Match {
  const industries = industriesMatched(p, profile);
  const tech = techMatches(p, profile);
  const met = needsMet(p, profile);
  const wanted = (p.needs ?? []).length || 1;
  const featured = isFeatured(p, now);
  const recency = Math.max(0, 1 - p.daysSinceUpdate / RECENCY_DAYS);
  const ago = p.daysSinceUpdate === 0 ? "today" : `${p.daysSinceUpdate} days ago`;

  const parts: MatchPart[] = [
    { key: "industry", label: "Industry", note: industries.length ? industries.join(", ") : "None of your picks", points: industries.length ? WEIGHTS.industry : 0, max: WEIGHTS.industry },
    { key: "tech", label: "Kind of product", note: tech ? (p.tech ?? []).filter((t) => profile.tech.includes(t)).join(", ") : "Not one you picked", points: tech ? WEIGHTS.tech : 0, max: WEIGHTS.tech },
    { key: "expertise", label: "Needs you can meet", note: met.length ? `${met.length} of ${wanted}: ${met.map((n) => needLabel(n).toLowerCase()).join(", ")}` : "None of what they ask for", points: WEIGHTS.expertise * (met.length / wanted), max: WEIGHTS.expertise },
    { key: "featured", label: "Featured by CFCI", note: featured ? "Yes" : "No", points: featured ? WEIGHTS.featured : 0, max: WEIGHTS.featured },
    { key: "updated", label: "Changed since you looked", note: updatedSinceSeen ? "Yes" : "No", points: updatedSinceSeen ? WEIGHTS.updatedSinceSeen : 0, max: WEIGHTS.updatedSinceSeen },
    { key: "recency", label: "Recently updated", note: `Last update ${ago}`, points: WEIGHTS.recency * recency, max: WEIGHTS.recency },
  ];
  const score = parts.reduce((sum, x) => sum + x.points, 0);
  const max = parts.reduce((sum, x) => sum + x.max, 0);

  const reason = met.length
    ? `They need ${met.map((n) => needLabel(n).toLowerCase()).slice(0, 2).join(" and ")}, which you can give`
    : industries.length
      ? `You picked ${industries[0]!.toLowerCase()}`
      : tech
        ? `You picked ${(p.tech ?? []).find((t) => profile.tech.includes(t))}`
        : "";
  return { score, max, reason, parts };
}
