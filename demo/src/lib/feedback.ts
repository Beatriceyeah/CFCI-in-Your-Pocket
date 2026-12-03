import type { DimensionKey, Evaluation } from "../types";

export type FeedbackField = DimensionKey | "general";

export interface FeedbackItem {
  key: string;
  evalId: string;
  viewerLabel: string;
  viewerName: string;
  at: string;
  field: FeedbackField;
  text: string;
  rating?: number;
  partial?: boolean;
}

/** Flattens evaluations into individual comments: one per lens note, plus overall comments and intro offers. */
export function feedbackItems(evaluations: Evaluation[]): FeedbackItem[] {
  const items: FeedbackItem[] = [];
  for (const e of evaluations) {
    const base = { evalId: e.id, viewerLabel: e.viewerLabel, viewerName: e.viewerName ?? e.viewerLabel, at: e.at, partial: e.partial };
    (Object.keys(e.notes) as DimensionKey[]).forEach((dim) => {
      const text = e.notes[dim]?.trim();
      if (text) items.push({ ...base, key: `${e.id}:${dim}`, field: dim, text, rating: e.ratings[dim] });
    });
    if (e.comment) items.push({ ...base, key: `${e.id}:general`, field: "general", text: e.comment });
    if (e.reactions.network || e.reactions.customers) {
      items.push({
        ...base,
        key: `${e.id}:intro`,
        field: "general",
        text: e.introNote ? `Offers an intro: ${e.introNote}` : "Offers to introduce you to someone",
      });
    }
  }
  // The same person saying the same thing twice (for example two offers to introduce) is shown once, the latest one.
  const seen = new Set<string>();
  return items
    .sort((a, b) => b.at.localeCompare(a.at))
    .filter((i) => {
      const same = `${i.viewerName}|${i.viewerLabel}|${i.field}|${i.text}`;
      if (seen.has(same)) return false;
      seen.add(same);
      return true;
    });
}

export function groupBy<T>(items: T[], keyOf: (item: T) => string): [string, T[]][] {
  const map = new Map<string, T[]>();
  for (const item of items) {
    const k = keyOf(item);
    map.set(k, [...(map.get(k) ?? []), item]);
  }
  return [...map.entries()];
}
