import type { Match } from "../lib/match";
import type { Product } from "../types";
import { Sheet } from "./Sheet";

// The ranking, laid open: every factor, what it found for this team, and the points it gave. It is the same score the
// feed sorts by, so a demo viewer can see why a team is first.
export function MatchBreakdown({ product, match, onClose }: { product: Product; match: Match; onClose: () => void }) {
  return (
    <Sheet title="How this team was ranked" onClose={onClose}>
      <div className="flex flex-col gap-5 p-5">
        <header className="flex flex-col gap-1">
          <p className="text-sm font-semibold text-muted">{product.name}</p>
          <p className="font-display text-[2rem] font-bold leading-none text-navy">
            {Math.round(match.score)} <span className="text-lg font-semibold text-muted">out of {match.max}</span>
          </p>
          <p className="text-[0.95rem] leading-snug text-muted">The feed shows the highest scores first. Here is where this score comes from.</p>
        </header>
        <ul className="flex flex-col gap-4">
          {match.parts.map((x) => (
            <li key={x.key} className="flex flex-col gap-1.5">
              <div className="flex items-baseline justify-between gap-3">
                <p className="font-semibold text-navy">{x.label}</p>
                <p className="shrink-0 text-sm font-semibold tabular-nums text-navy">
                  {x.points > 0 ? "+" : ""}
                  {Math.round(x.points)} <span className="font-normal text-muted">of {x.max}</span>
                </p>
              </div>
              <div className="h-1.5 overflow-hidden rounded-full bg-royal/10" aria-hidden="true">
                <div className="h-full rounded-full bg-royal" style={{ width: `${(x.points / x.max) * 100}%` }} />
              </div>
              <p className="text-[0.88rem] leading-snug text-muted">{x.note}</p>
            </li>
          ))}
        </ul>
        <p className="text-[0.85rem] leading-snug text-muted">
          Teams you passed on come back at the end. Teams you saved wait in My teams.
        </p>
      </div>
    </Sheet>
  );
}
