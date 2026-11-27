import { EXPERTISE_MEETS, INDUSTRIES, needLabel } from "../data/profile";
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
  capital: 5,
} as const;
const RECENCY_DAYS = 60;

/** The needs this viewer could meet, from their expertise (and, for investors, capital). */
export function needsMet(p: Product, profile: MatchProfile): NeedKey[] {
  const offered = new Set<NeedKey>([
    ...profile.expertise.flatMap((e) => EXPERTISE_MEETS[e]),
    ...(profile.roles.includes("investor") ? (["capital"] as NeedKey[]) : []),
  ]);
  return (p.needs ?? []).filter((n) => offered.has(n));
}

export function industriesMatched(p: Product, profile: MatchProfile): string[] {
  return INDUSTRIES.filter((i) => profile.industries.includes(i.key) && (p.industries ?? []).includes(i.key)).map((i) => i.label);
}

export const techMatches = (p: Product, profile: MatchProfile): boolean => (p.tech ?? []).some((t) => profile.tech.includes(t));

export interface Match {
  score: number;
  /** One plain line saying why this product is here, or empty when nothing in the profile matched. */
  reason: string;
}

export function matchScore(
  p: Product,
  profile: MatchProfile,
  { updatedSinceSeen = false, now = Date.now() }: { updatedSinceSeen?: boolean; now?: number } = {},
): Match {
  let score = 0;
  const industries = industriesMatched(p, profile);
  const tech = techMatches(p, profile);
  const met = needsMet(p, profile);
  const wanted = (p.needs ?? []).length || 1;

  if (industries.length) score += WEIGHTS.industry;
  if (tech) score += WEIGHTS.tech;
  score += WEIGHTS.expertise * (met.length / wanted);
  if (isFeatured(p, now)) score += WEIGHTS.featured;
  if (updatedSinceSeen) score += WEIGHTS.updatedSinceSeen;
  score += WEIGHTS.recency * Math.max(0, 1 - p.daysSinceUpdate / RECENCY_DAYS);
  if (profile.roles.includes("investor") && p.fundraising && p.fundraising.want !== "mentorship") score += WEIGHTS.capital;

  const reason = met.length
    ? `They need ${met.map((n) => needLabel(n).toLowerCase()).slice(0, 2).join(" and ")}, which you can give`
    : industries.length
      ? `You picked ${industries[0]!.toLowerCase()}`
      : tech
        ? `You picked ${(p.tech ?? []).find((t) => profile.tech.includes(t))}`
        : "";
  return { score, reason };
}
