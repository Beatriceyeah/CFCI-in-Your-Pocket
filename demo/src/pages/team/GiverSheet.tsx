import { LinkedInLink } from "../../components/LinkedInLink";
import { Sheet } from "../../components/Sheet";
import { DIMENSIONS, REACTIONS } from "../../data/dimensions";
import { INDUSTRIES, needIcon, needLabel } from "../../data/profile";
import { VIEWER_PROFILES } from "../../data/seed";
import { Icon, type IconName } from "../../components/Icon";
import { useStore } from "../../store/StoreContext";
import type { Evaluation } from "../../types";

// Who gave the feedback: their background, what they offered to do for this team, and how they scored it.
export function GiverSheet({ name, role, evaluations, onClose }: { name: string; role: string; evaluations: Evaluation[]; onClose: () => void }) {
  const { state } = useStore();
  const sample = VIEWER_PROFILES[name];
  // Someone who used the app in this demo has the profile they set up; the placeholder reviewers have sample text.
  const industryKeys = sample?.industries ?? state.profile.industries;
  const industries = INDUSTRIES.filter((i) => industryKeys.includes(i.key)).map((i) => i.label);
  const offers = REACTIONS.filter((r) => evaluations.some((e) => e.reactions[r.key]));
  const intro = evaluations.map((e) => e.introNote).find(Boolean);
  const scores = DIMENSIONS.map((d) => ({ label: d.label, value: evaluations.map((e) => e.ratings[d.key]).find((v) => v !== undefined) })).filter((x) => x.value !== undefined);

  const heading = "text-xs font-bold uppercase tracking-wider text-royal";
  return (
    <Sheet title="About this person" onClose={onClose}>
      <div className="flex flex-col gap-5 p-5">
        <header className="flex items-start gap-3.5">
          <span className="grid size-14 shrink-0 place-items-center rounded-full bg-royal/10 font-display text-lg font-bold text-navy" aria-hidden="true">
            {name.split(/\s+/).slice(0, 2).map((w) => w[0]).join("")}
          </span>
          <div className="min-w-0 flex-1">
            <p className="font-display text-xl font-bold leading-tight text-navy">{name}</p>
            <p className="text-sm text-muted">{role}</p>
          </div>
          {/* Demo: there are no real profiles, so the mark opens LinkedIn's home page. */}
          <LinkedInLink href="https://www.linkedin.com/" name={name} />
        </header>

        {sample && <p className="text-[0.98rem] leading-snug text-ink">{sample.about}</p>}

        {industries.length > 0 && (
          <section className="flex flex-col gap-2">
            <h3 className={heading}>Knows about</h3>
            <p className="text-[0.95rem] text-ink">{industries.join(", ")}</p>
          </section>
        )}

        <section className="flex flex-col gap-2">
          <h3 className={heading}>Offered to help with</h3>
          {offers.length ? (
            <ul className="flex flex-wrap gap-2">
              {offers.map((r) => (
                <li key={r.key} className="flex items-center gap-1.5 rounded-full bg-royal/10 px-3 py-1.5 text-sm font-semibold text-navy">
                  <Icon name={needIcon(r.key) as IconName} className="size-4 text-royal" />
                  {needLabel(r.key)}
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-muted">Nothing offered yet.</p>
          )}
          {intro && <p className="text-sm leading-snug text-ink">Could introduce you to: {intro}</p>}
        </section>

        {scores.length > 0 && (
          <section className="flex flex-col gap-2">
            <h3 className={heading}>How they scored you</h3>
            <ul className="flex flex-col gap-1.5">
              {scores.map((x) => (
                <li key={x.label} className="flex justify-between text-[0.95rem]">
                  <span>{x.label}</span>
                  <span className="font-semibold tabular-nums text-navy">{x.value}/5</span>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
    </Sheet>
  );
}
