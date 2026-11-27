import { describeMember, students, teamSummary } from "../lib/team";
import { useStore } from "../store/StoreContext";
import type { Product } from "../types";
import { Icon } from "./Icon";
import { NeedPill } from "./NeedPill";
import { PersonAvatar } from "./TeamPhoto";

// First-impression card, laid out like a post: the people first (round photos, names, who they are), then the product
// in the middle (name and one-liner, big), then what the team is looking for at the bottom. The full team, with
// LinkedIn, is in the detail sheet.
export function ProductCard({
  product,
  featured = false,
  updated = false,
}: {
  product: Product;
  featured?: boolean;
  updated?: boolean;
}) {
  const { state } = useStore();
  // The needs you said you can help with get a light blue fill, so a match shows at a glance.
  const offered = state.profile.expertise;
  const people = students(product).length ? students(product) : product.team;
  const names =
    people.length <= 2 ? people.map((m) => m.name).join(" & ") : `${people[0]!.name}, ${people[1]!.name} +${people.length - 2}`;
  const who =
    people.length === 1
      ? describeMember(people[0]!)
          .filter(([k]) => k === "Role" || k === "Degree")
          .map(([, v]) => v)
          .join(" · ")
      : teamSummary(product);

  return (
    <article className="product-card relative flex h-full flex-col overflow-y-auto overflow-x-hidden rounded-[1.75rem] bg-white shadow-[0_18px_40px_-12px_rgba(0,40,100,0.28)] ring-1 ring-white">
      {/* A soft Duke-blue glow in the corner, the only colour on the card. */}
      <span aria-hidden="true" className="pointer-events-none absolute -right-20 -top-20 size-64 rounded-full bg-[radial-gradient(circle,rgba(0,83,155,0.13)_0%,rgba(0,83,155,0)_68%)]" />
      <div className="pc-top relative flex min-h-min flex-1 flex-col gap-4 px-6 py-5">
        <div className="pc-meta flex items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex shrink-0 -space-x-2.5">
              {people.slice(0, 3).map((m, i) => (
                <PersonAvatar key={m.name} member={m} index={i} className="size-11 !rounded-full ring-2 ring-white" />
              ))}
            </div>
            <div className="min-w-0">
              <p className="truncate text-[0.95rem] font-semibold leading-tight text-navy">{names}</p>
              {who && <p className="truncate text-[0.8rem] leading-snug text-muted">{who}</p>}
            </div>
          </div>
          <div className="flex shrink-0 flex-col items-end gap-1">
            {featured && (
              <span className="flex items-center gap-1 rounded-full bg-interest px-2.5 py-1 text-xs font-bold text-white">
                <Icon name="star" className="size-3.5" />
                Featured
              </span>
            )}
            {updated && (
              <span className="whitespace-nowrap rounded-full bg-interest/12 px-2.5 py-1 text-xs font-bold text-interest-deep">
                Updated
              </span>
            )}
          </div>
        </div>

        <div className="pc-group flex flex-1 flex-col justify-center gap-3">
          <p className="pc-status w-fit rounded-full bg-royal/10 px-3 py-1 text-[0.78rem] font-semibold text-navy">{product.stage}</p>
          <h2 className="pc-title font-display text-[clamp(1.6rem,7.5cqh,2.5rem)] font-bold leading-[1.05] tracking-tight text-navy">
            {product.name}
          </h2>
          <p className="pc-line-text line-clamp-5 text-[clamp(1.1rem,4.8cqh,1.5rem)] font-normal leading-[1.35] text-ink/85">{product.tagline}</p>
        </div>

        {(product.needs?.length ?? 0) > 0 && (
          <div className="pc-needs flex flex-col gap-2">
            <p className="pc-needs-label text-[0.78rem] font-bold uppercase tracking-wider text-royal">Looking for</p>
            <ul className="flex flex-wrap gap-2" aria-label="Looking for">
              {product.needs!.map((n) => (
                <NeedPill key={n} need={n} matched={offered.includes(n)} />
              ))}
            </ul>
          </div>
        )}
      </div>
    </article>
  );
}
