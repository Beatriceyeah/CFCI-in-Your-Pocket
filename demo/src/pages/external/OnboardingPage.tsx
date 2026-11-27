import { useState } from "react";
import { Icon } from "../../components/Icon";
import { COPY, Heading, ProfileStep, STEPS, type Draft } from "../../components/ProfileFields";
import { useStore } from "../../store/StoreContext";

// A few short questions before the first feed, one per screen. Everything can be skipped: with no answers the feed
// simply ranks by how recently teams updated and what CFCI features.
export function OnboardingPage() {
  const { state, dispatch } = useStore();
  const [i, setI] = useState(0);
  const [draft, setDraft] = useState<Draft>({
    roles: state.profile.roles,
    expertise: state.profile.expertise,
    tech: state.profile.tech,
    industries: state.profile.industries,
  });
  const step = STEPS[i]!;
  const last = i === STEPS.length - 1;
  const first = (state.session?.name ?? "").split(" ")[0] ?? "";

  const finish = () => {
    dispatch({ type: "set_profile", patch: { done: true, roles: draft.roles, expertise: draft.expertise, tech: draft.tech, industries: draft.industries } });
  };

  const picked = [draft.tech.length + draft.industries.length, draft.expertise.length][i] ?? 0;

  return (
    // A white page (the app's grey canvas is cancelled here) so the pale tiles read as light, not grey.
    <div className="-mx-4 -mb-24 -mt-4 flex flex-1 flex-col bg-white px-4 pb-24 pt-4">
    <div className="mx-auto flex w-full max-w-md flex-1 flex-col">
      <div className="flex flex-col gap-3 pb-4">
        <div className="flex items-center justify-between gap-3">
          <p className="text-sm font-semibold text-muted">
            Step {i + 1} of {STEPS.length}
          </p>
          <button type="button" onClick={finish} className="text-sm font-semibold text-royal">
            Skip for now
          </button>
        </div>
        <div className="flex gap-1.5" role="img" aria-label={`Step ${i + 1} of ${STEPS.length}`}>
          {STEPS.map((s, n) => (
            <span key={s} className={`h-1.5 flex-1 rounded-full ${n <= i ? "bg-navy" : "bg-navy/10"}`} />
          ))}
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-5 pb-4">
        <header className="flex flex-col gap-2 pt-1">
          {i === 0 && first && <p className="font-display text-[1.05rem] text-muted">Hello, {first}</p>}
          <Heading copy={COPY[step]} />
          <p className="text-[1rem] leading-snug text-muted [text-wrap:pretty]">{COPY[step].hint}</p>
        </header>
        <ProfileStep step={step} draft={draft} onChange={(patch) => setDraft((d) => ({ ...d, ...patch }))} />
      </div>

      <div className="sticky bottom-[3.7rem] z-10 -mx-1 flex flex-col gap-2 border-t border-line bg-white px-1 pb-2 pt-3">
        <div className="flex gap-2.5">
          {i > 0 && (
            <button type="button" onClick={() => setI(i - 1)} className="rounded-full bg-surface px-6 py-3.5 font-semibold text-navy ring-1 ring-line">
              Back
            </button>
          )}
          <button
            type="button"
            onClick={() => (last ? finish() : setI(i + 1))}
            className={`flex flex-1 items-center justify-center gap-2 rounded-full px-6 py-3.5 text-[1.02rem] font-semibold transition ${
              picked > 0 ? "bg-navy text-white hover:bg-royal" : "bg-white text-navy ring-1 ring-line"
            }`}
          >
            {picked === 0 ? "Skip" : last ? "Show me teams" : "Next"}
            {picked > 0 && <Icon name="arrow" className="size-5" />}
          </button>
        </div>
      </div>
    </div>
    </div>
  );
}
