import type { ReactNode } from "react";
import { EXPERTISE, INDUSTRIES, TECH } from "../data/profile";
import type { Profile } from "../types";
import { Icon, type IconName } from "./Icon";

export type Draft = Omit<Profile, "done">;
export type StepKey = "interests" | "expertise";

export const STEPS: StepKey[] = ["interests", "expertise"];

const toggle = <T,>(list: T[], v: T): T[] => (list.includes(v) ? list.filter((x) => x !== v) : [...list, v]);

interface Copy {
  /** The first words of the heading are set light, the rest bold, so the question has a point of emphasis. */
  light: string;
  bold: string;
  hint: string;
}
export const COPY: Record<StepKey, Copy & { title: string }> = {
  interests: { light: "What are you", bold: "interested in?", hint: "Pick as many as you like.", title: "What are you interested in?" },
  expertise: { light: "What are you", bold: "good at?", hint: "We'll show you teams that need your skills first.", title: "What are you good at?" },
};

export function Heading({ copy }: { copy: Copy }) {
  return (
    <h1 className="font-display text-[2rem] leading-[1.1] tracking-tight text-navy [text-wrap:balance]">
      <span className="font-sans font-normal text-navy/60">{copy.light}</span> <span className="font-bold">{copy.bold}</span>
    </h1>
  );
}

// Soft blocks with one calm colour family (Duke blue tints), like the friendly onboarding screens people know: each
// choice is a tile with a big rounded shape tucked into the corner and a small line icon on it. Three tints rotate so
// neighbours differ. Picked = a deeper blue tint with a blue outline and a filled check.
const TONES = [
  { bg: "#f4f8fe", shape: "#e0eafa" },
  { bg: "#eef4fc", shape: "#d6e4f8" },
  { bg: "#f8fbff", shape: "#e4edfa" },
];
// Different corner shapes so the tiles do not look stamped.
const SHAPES = ["rounded-[42%_58%_55%_45%]", "rounded-full", "rounded-[55%_45%_40%_60%]", "rounded-[30%]"];

function PastelTile({
  on,
  onClick,
  label,
  blurb,
  icon,
  tone,
  tall = false,
  wide = false,
}: {
  on: boolean;
  onClick: () => void;
  label: string;
  blurb?: string;
  icon?: string;
  tone: number;
  tall?: boolean;
  /** Spans both columns: used for the last tile when the count is odd, so no tile sits alone. */
  wide?: boolean;
}) {
  const t = TONES[tone % TONES.length]!;
  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={onClick}
      style={{ backgroundColor: on ? "#c3d6f4" : t.bg }}
      className={`${wide ? "col-span-2" : ""} relative flex w-full flex-col justify-between overflow-hidden rounded-3xl p-4 text-left transition active:scale-[0.98] ${
        tall ? "min-h-[9.5rem]" : "min-h-[7.25rem]"
      } ${on ? "ring-2 ring-royal" : "ring-1 ring-[#dce7f7]"}`}
    >
      <span aria-hidden="true" style={{ backgroundColor: on ? "#9dbbea" : t.shape }} className={`absolute -bottom-6 -right-5 size-24 ${SHAPES[tone % SHAPES.length]}`} />
      {icon && (
        <span aria-hidden="true" className="absolute bottom-3.5 right-3.5 text-navy/80">
          <Icon name={icon as IconName} className="size-8" />
        </span>
      )}
      <span className="relative">
        <span className={`block font-display text-[1.02rem] font-semibold leading-tight [text-wrap:balance] text-navy`}>{label}</span>
        {blurb && <span className={`mt-1 block max-w-[85%] text-[0.8rem] leading-snug text-navy/65`}>{blurb}</span>}
      </span>
      <span
        aria-hidden="true"
        className={`relative mt-3 grid size-6 place-items-center rounded-full transition ${on ? "bg-royal text-white" : "bg-white/70 ring-1 ring-inset ring-navy/15"}`}
      >
        {on && <Icon name="check" className="size-3.5" />}
      </span>
    </button>
  );
}

export function ProfileStep({ step, draft, onChange }: { step: StepKey; draft: Draft; onChange: (patch: Partial<Draft>) => void }): ReactNode {
  switch (step) {
    case "interests":
      return (
        <div className="flex flex-col gap-7">
          <section className="flex flex-col gap-3" aria-label="Kind of product">
            <h2 className="font-display text-[1.05rem] font-semibold text-navy">What kind of product?</h2>
            <div className="grid grid-cols-2 gap-3">
              {TECH.map((t, n) => (
                <PastelTile key={t.key} tall tone={n} on={draft.tech.includes(t.key)} icon={t.icon} label={t.label} blurb={t.blurb} onClick={() => onChange({ tech: toggle(draft.tech, t.key) })} />
              ))}
            </div>
          </section>
          <section className="flex flex-col gap-3" aria-label="Industry">
            <h2 className="font-display text-[1.05rem] font-semibold text-navy">Which industries?</h2>
            <div className="grid grid-cols-2 gap-3">
              {INDUSTRIES.map((t, n) => (
                <PastelTile key={t.key} tone={n + 2} on={draft.industries.includes(t.key)} icon={t.icon} label={t.label} onClick={() => onChange({ industries: toggle(draft.industries, t.key) })} />
              ))}
            </div>
          </section>
        </div>
      );
    case "expertise":
      return (
        <div className="grid grid-cols-2 gap-3">
          {EXPERTISE.map((e, n) => (
            <PastelTile key={e.key} wide={EXPERTISE.length % 2 === 1 && n === EXPERTISE.length - 1} tone={n + 1} on={draft.expertise.includes(e.key)} icon={e.icon} label={e.label} onClick={() => onChange({ expertise: toggle(draft.expertise, e.key) })} />
          ))}
        </div>
      );
  }
}

function SmallChip({ on, onClick, label }: { on: boolean; onClick: () => void; label: string }) {
  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={onClick}
      className={`flex min-h-11 w-full items-center justify-between gap-2 rounded-xl px-3.5 py-2 text-left text-[0.9rem] font-medium leading-tight transition ${
        on ? "bg-royal/10 text-navy ring-1 ring-royal" : "bg-white text-ink ring-1 ring-line hover:ring-royal/60"
      }`}
    >
      <span>{label}</span>
      {on && <Icon name="check" className="size-4 shrink-0 text-royal" />}
    </button>
  );
}

// The same choices as onboarding, set small: a label and a row of chips per question. Used where people edit their
// profile later (My info), so it stays quiet instead of repeating the onboarding tiles.
export function ProfileCompact({ draft, onChange }: { draft: Draft; onChange: (patch: Partial<Draft>) => void }): ReactNode {
  const groups: { title: string; chips: ReactNode }[] = [
    {
      title: "Kind of product",
      chips: TECH.map((t) => <SmallChip key={t.key} on={draft.tech.includes(t.key)} label={t.label} onClick={() => onChange({ tech: toggle(draft.tech, t.key) })} />),
    },
    {
      title: "Industries",
      chips: INDUSTRIES.map((t) => <SmallChip key={t.key} on={draft.industries.includes(t.key)} label={t.label} onClick={() => onChange({ industries: toggle(draft.industries, t.key) })} />),
    },
    {
      title: "What you are good at",
      chips: EXPERTISE.map((e) => <SmallChip key={e.key} on={draft.expertise.includes(e.key)} label={e.label} onClick={() => onChange({ expertise: toggle(draft.expertise, e.key) })} />),
    },
  ];
  return (
    <div className="flex flex-col gap-4">
      {groups.map((g) => (
        <div key={g.title} className="flex flex-col gap-2">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-muted">{g.title}</h3>
          <div className="grid grid-cols-2 gap-2">{g.chips}</div>
        </div>
      ))}
    </div>
  );
}
