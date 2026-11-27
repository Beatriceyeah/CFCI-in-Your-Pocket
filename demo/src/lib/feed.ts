import type { Evaluation, Product, SwipeRecord } from "../types";
import { isListed } from "./analytics";
import { EMPTY_MATCH, matchScore, type MatchProfile } from "./match";

interface FeedInput {
  products: Product[];
  swipes: Record<string, SwipeRecord>;
  evaluations: Evaluation[];
  /** The product version this viewer last saw, per product. */
  seen: Record<string, number>;
  /** Who is looking: their areas and expertise decide the order. See lib/match.ts. */
  profile?: MatchProfile;
  /** The search box. */
  matches?: (p: Product) => boolean;
  now?: number;
}

/**
 * What Browse shows, in order, best match first.
 * 1. every venture you have not decided on, plus ventures the team has updated since you last saw them (new, or passed
 *    on), ranked by one match score: your areas, your expertise against the team's needs, how
 *    recently the team updated, whether CFCI features it, and whether it changed since you looked (see lib/match.ts)
 * 2. ventures you passed on once, oldest decision first. Passing on one again is final: it leaves the loop
 *    (and stays under Not interested) unless the team updates it.
 * Ventures you saved or reviewed are left out: they wait in My reviews, where a review shows what changed.
 */
export function buildFeed({ products, swipes, evaluations, seen, profile = EMPTY_MATCH, matches = () => true, now = Date.now() }: FeedInput): Product[] {
  const reviewed = new Set(evaluations.map((e) => e.productId));
  const undecided = (p: Product) => !swipes[p.id];
  const updatedSinceSeen = (p: Product): boolean => {
    const baseline = seen[p.id] ?? swipes[p.id]?.version;
    return baseline !== undefined && (p.version ?? 1) > baseline;
  };
  // A venture passed on twice is out of the loop for good, unless the team updates it.
  const candidates = products.filter(
    (p) =>
      isListed(p) &&
      matches(p) &&
      !reviewed.has(p.id) &&
      swipes[p.id]?.direction !== "right" &&
      !(swipes[p.id]?.final && !updatedSinceSeen(p)),
  );

  const ranked = candidates
    .filter((p) => undecided(p) || updatedSinceSeen(p))
    .map((p) => ({ p, score: matchScore(p, profile, { updatedSinceSeen: updatedSinceSeen(p), now }).score }))
    .sort((a, b) => b.score - a.score || a.p.daysSinceUpdate - b.p.daysSinceUpdate)
    .map((x) => x.p);
  const taken = new Set(ranked.map((p) => p.id));
  const looped = candidates
    .filter((p) => !taken.has(p.id))
    .sort((a, b) => (swipes[a.id]?.at ?? "").localeCompare(swipes[b.id]?.at ?? ""));

  return [...ranked, ...looped];
}
