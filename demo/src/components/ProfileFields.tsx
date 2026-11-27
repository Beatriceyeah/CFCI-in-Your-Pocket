import type { ReactNode } from "react";
import { EXPERTISE, INDUSTRIES, TECH } from "../data/profile";
import type { ExpertiseKey, IndustryKey, Profile, TechKey } from "../types";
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
  expertise: { light: "How can you", bold: "help?", hint: "We'll show you teams looking for this first.", title: "How can you help?" },
};

export function Heading({ copy }: { copy: Copy }) {
  // One weight, two tones: the question reads as one line of the same type, with the key words darker.
  return (
    <h1 className="font-display text-[2rem] font-bold leading-[1.1] tracking-tight text-navy [text-wrap:balance]">
      <span className="text-navy/55">{copy.light}</span> {copy.bold}
    </h1>
  );
}

// Every option is a slim capsule row with a thin outline: a small round icon, the label, and a check on the right once
// it is picked (the outline darkens too). Plain and quick to scan, like the onboarding screens people already know.
function ChoiceList({
  items,
  isOn,
  onToggle,
}: {
  items: { key: string; label: string; icon?: string }[];
  isOn: (key: string) => boolean;
  onToggle: (key: string) => void;
}) {
  return (
    <ul className="flex flex-col gap-2.5">
      {items.map((it) => {
        const on = isOn(it.key);
        return (
          <li key={it.key}>
            <button
              type="button"
              aria-pressed={on}
              onClick={() => onToggle(it.key)}
              className={`flex min-h-[3.25rem] w-full items-center gap-3 rounded-full bg-white py-2 pl-2.5 pr-4 text-left transition ${
                on ? "ring-[1.5px] ring-navy" : "ring-1 ring-navy/20 hover:ring-navy/40"
              }`}
            >
              <span aria-hidden="true" className="grid size-9 shrink-0 place-items-center rounded-full bg-royal/10 text-royal">
                <Icon name={(it.icon ?? "check") as IconName} className="size-[1.1rem]" />
              </span>
              <span className={`flex-1 text-[1rem] leading-snug text-navy ${on ? "font-semibold" : "font-medium"}`}>{it.label}</span>
              {on && <Icon name="check" className="size-5 shrink-0 text-royal" />}
            </button>
          </li>
        );
      })}
    </ul>
  );
}

export function ProfileStep({ step, draft, onChange }: { step: StepKey; draft: Draft; onChange: (patch: Partial<Draft>) => void }): ReactNode {
  switch (step) {
    case "interests":
      return (
        <div className="flex flex-col gap-7">
          <section className="flex flex-col gap-3" aria-label="Kind of product">
            <h2 className="font-display text-[1.05rem] font-semibold text-navy">What kind of product?</h2>
            <ChoiceList
              items={TECH}
              isOn={(k) => draft.tech.includes(k as TechKey)}
              onToggle={(k) => onChange({ tech: toggle(draft.tech, k as TechKey) })}
            />
          </section>
          <section className="flex flex-col gap-3" aria-label="Industry">
            <h2 className="font-display text-[1.05rem] font-semibold text-navy">Which industries?</h2>
            <ChoiceList
              items={INDUSTRIES}
              isOn={(k) => draft.industries.includes(k as IndustryKey)}
              onToggle={(k) => onChange({ industries: toggle(draft.industries, k as IndustryKey) })}
            />
          </section>
        </div>
      );
    case "expertise":
      return (
        <ChoiceList
          items={EXPERTISE}
          isOn={(k) => draft.expertise.includes(k as ExpertiseKey)}
          onToggle={(k) => onChange({ expertise: toggle(draft.expertise, k as ExpertiseKey) })}
        />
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
      title: "How you can help",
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
