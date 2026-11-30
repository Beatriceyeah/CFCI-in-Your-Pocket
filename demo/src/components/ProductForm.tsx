import { useState } from "react";
import { NEEDS } from "../data/profile";
import type { Fundraising, NeedKey, Product, TeamMember } from "../types";
import { fileToDataUrl } from "../lib/image";
import { Chip } from "./Pill";
import { TeamUploads } from "./TeamUploads";

interface Props {
  product: Product;
  askChangeNote: boolean;
  submitLabel: string;
  onSubmit: (patch: Partial<Product>, note: string) => void;
  onSkip?: () => void;
  initialNote?: string;
}

const lines = (s: string): string[] =>
  s
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean);

function Field({ id, label, hint, children }: { id: string; label: string; hint?: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={id} className="text-sm font-semibold text-navy">
        {label}
      </label>
      {children}
      {hint && <p className="text-xs text-muted">{hint}</p>}
    </div>
  );
}

const INPUT = "rounded-xl border border-line bg-surface px-3 py-2 text-[0.95rem]";

export function ProductForm({ product, askChangeNote, submitLabel, onSubmit, onSkip, initialNote = "" }: Props) {
  const [name, setName] = useState(product.name);
  const [tagline, setTagline] = useState(product.tagline);
  const [pitchProblem, setPitchProblem] = useState(product.pitchProblem);
  const [pitchSolution, setPitchSolution] = useState(product.pitchSolution);
  const [summary, setSummary] = useState(product.summary);
  const [problems, setProblems] = useState(product.problems.join("\n"));
  const [solution, setSolution] = useState(product.solution.join("\n"));
  const [next, setNext] = useState(product.next.join("\n"));
  const [teamPhoto, setTeamPhoto] = useState(product.teamPhoto ?? "");
  const [deckName, setDeckName] = useState(product.deckName ?? "");
  const [cover, setCover] = useState("");
  const [demoPhoto, setDemoPhoto] = useState(product.demoPhoto ?? "");
  const [note, setNote] = useState(initialNote);
  const [needs, setNeeds] = useState<NeedKey[]>(product.needs ?? []);
  const [round, setRound] = useState(product.fundraising?.round ?? "");
  const [want, setWant] = useState<Fundraising["want"]>(product.fundraising?.want ?? "mentorship");
  const [amount, setAmount] = useState(product.fundraising?.amount ?? "");
  const [use, setUse] = useState(product.fundraising?.use ?? "");
  const [website, setWebsite] = useState(product.website ?? "");
  const [whyWeBuild, setWhyWeBuild] = useState(product.whyWeBuild ?? "");
  const [team, setTeam] = useState<TeamMember[]>(product.team);
  const setMember = (i: number, patch: Partial<TeamMember>) => setTeam((t) => t.map((m, n) => (n === i ? { ...m, ...patch } : m)));

  const valid = name.trim() !== "" && tagline.trim() !== "" && (!askChangeNote || note.trim() !== "");

  return (
    <form
      className="flex flex-col gap-4"
      onSubmit={(e) => {
        e.preventDefault();
        if (!valid) return;
        onSubmit(
          {
            name: name.trim(),
            tagline: tagline.trim(),
            pitchProblem: pitchProblem.trim(),
            pitchSolution: pitchSolution.trim(),
            summary: summary.trim(),
            problems: lines(problems),
            solution: lines(solution),
            next: lines(next),
            needs,
            fundraising: round.trim() ? { round: round.trim(), want, ...(want !== "mentorship" && amount.trim() ? { amount: amount.trim(), use: use.trim() } : {}) } : undefined,
            website: website.trim() || undefined,
            whyWeBuild: whyWeBuild.trim() || undefined,
            team: team.map((m) => ({ ...m, linkedin: m.linkedin?.trim() || undefined, background: m.background?.trim() || undefined, why: m.why?.trim() || undefined, hobbies: m.hobbies?.trim() || undefined })),
            ...(teamPhoto ? { teamPhoto } : {}),
            ...(deckName ? { deckName } : {}),
            ...(demoPhoto ? { demoPhoto } : {}),
          },
          note.trim(),
        );
      }}
    >
      <Field id="pf-name" label="Product name">
        <input id="pf-name" className={INPUT} value={name} onChange={(e) => setName(e.target.value)} />
      </Field>
      <Field id="pf-tagline" label="One-sentence intro" hint="Shown on the browse card.">
        <input id="pf-tagline" className={INPUT} value={tagline} onChange={(e) => setTagline(e.target.value)} />
      </Field>
      <Field id="pf-pitch-problem" label="The problem, in one sentence" hint="First thing people read on your card.">
        <textarea id="pf-pitch-problem" rows={2} className={INPUT} value={pitchProblem} onChange={(e) => setPitchProblem(e.target.value)} />
      </Field>
      <Field id="pf-pitch-solution" label="The solution, in one sentence" hint="Shown right under the problem.">
        <textarea id="pf-pitch-solution" rows={2} className={INPUT} value={pitchSolution} onChange={(e) => setPitchSolution(e.target.value)} />
      </Field>
      <TeamUploads idPrefix="pf" photo={teamPhoto} deckName={deckName} onPhoto={setTeamPhoto} onDeck={setDeckName} />
      <div className="grid grid-cols-2 gap-3">
        <Field id="pf-cover" label="Cover image">
          <label htmlFor="pf-cover" className="cursor-pointer rounded-xl border border-dashed border-royal px-3 py-2 text-center text-sm text-royal">
            {cover || "Choose file"}
            <input id="pf-cover" type="file" accept="image/*" className="sr-only" onChange={(e) => setCover(e.target.files?.[0]?.name ?? "")} />
          </label>
        </Field>
        <Field id="pf-demo" label="Demo photo" hint="Shown at the top of your page.">
          <label htmlFor="pf-demo" className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-royal px-3 py-2 text-center text-sm text-royal">
            {demoPhoto ? <img src={demoPhoto} alt="Demo preview" className="size-8 rounded-lg object-cover" /> : null}
            {demoPhoto ? "Change photo" : "Choose photo"}
            <input
              id="pf-demo"
              type="file"
              accept="image/*"
              className="sr-only"
              onChange={async (e) => {
                const file = e.target.files?.[0];
                if (file) setDemoPhoto(await fileToDataUrl(file, 900));
              }}
            />
          </label>
        </Field>
      </div>
      <Field id="pf-summary" label="Product brief">
        <textarea id="pf-summary" rows={3} className={INPUT} value={summary} onChange={(e) => setSummary(e.target.value)} />
      </Field>
      <Field id="pf-problems" label="The problem" hint="One point per line. This is what people read first.">
        <textarea id="pf-problems" rows={3} className={INPUT} value={problems} onChange={(e) => setProblems(e.target.value)} />
      </Field>
      <Field id="pf-solution" label="The solution" hint="One point per line.">
        <textarea id="pf-solution" rows={3} className={INPUT} value={solution} onChange={(e) => setSolution(e.target.value)} />
      </Field>
      <section className="flex flex-col gap-3 rounded-2xl bg-canvas p-4 ring-1 ring-line" aria-label="The team">
        <h3 className="font-display font-semibold text-navy">The team</h3>
        <p className="text-xs text-muted">Mentors look here first. Add your LinkedIn, say why you are the right person, and tell them a bit about you.</p>
        {team.map((m, i) =>
          /Faculty|Professor/.test(m.role) ? null : (
            <div key={m.name} className="flex flex-col gap-2 border-t border-line pt-3 first:border-t-0 first:pt-0">
              <p className="text-sm font-semibold text-navy">{m.name}</p>
              <input aria-label={`${m.name} LinkedIn link`} className={INPUT} type="url" placeholder="LinkedIn link" value={m.linkedin ?? ""} onChange={(e) => setMember(i, { linkedin: e.target.value })} />
              <input aria-label={`${m.name} background`} className={INPUT} placeholder="Your background, in one line" value={m.background ?? ""} onChange={(e) => setMember(i, { background: e.target.value })} />
              <input aria-label={`${m.name} hobbies`} className={INPUT} placeholder="What you like doing off the clock" value={m.hobbies ?? ""} onChange={(e) => setMember(i, { hobbies: e.target.value })} />
              <input aria-label={`${m.name} why you`} className={INPUT} placeholder="Why you are the right person for this" value={m.why ?? ""} onChange={(e) => setMember(i, { why: e.target.value })} />
            </div>
          ),
        )}
        <Field id="pf-why-build" label="Why are you building this?" hint="In your own words. Two or three sentences is plenty.">
          <textarea id="pf-why-build" rows={3} className={INPUT} value={whyWeBuild} onChange={(e) => setWhyWeBuild(e.target.value)} />
        </Field>
      </section>
      <section className="flex flex-col gap-3 rounded-2xl bg-canvas p-4 ring-1 ring-line" aria-label="What you need">
        <h3 className="font-display font-semibold text-navy">What do you need help with?</h3>
        <div className="flex flex-wrap gap-2">
          {NEEDS.map((n) => (
            <Chip key={n.key} active={needs.includes(n.key)} onClick={() => setNeeds((l) => (l.includes(n.key) ? l.filter((x) => x !== n.key) : [...l, n.key]))}>
              {n.label}
            </Chip>
          ))}
        </div>
        <Field id="pf-round" label="Are you raising money?" hint="Skip this if not. Otherwise, which round?">
          <input id="pf-round" className={INPUT} placeholder="For example: Pre-seed" value={round} onChange={(e) => setRound(e.target.value)} />
        </Field>
        {round.trim() !== "" && (
          <>
            <div className="flex flex-wrap gap-2" role="group" aria-label="What you want from this round">
              {(["mentorship", "capital", "both"] as const).map((w) => (
                <Chip key={w} active={want === w} onClick={() => setWant(w)}>
                  {w === "mentorship" ? "Mentorship" : w === "capital" ? "Capital" : "Both"}
                </Chip>
              ))}
            </div>
            {want !== "mentorship" && (
              <>
                <input aria-label="How much you are raising" className={INPUT} placeholder="How much are you raising?" value={amount} onChange={(e) => setAmount(e.target.value)} />
                <input aria-label="What the money is for" className={INPUT} placeholder="What will it be used for?" value={use} onChange={(e) => setUse(e.target.value)} />
              </>
            )}
          </>
        )}
        <Field id="pf-website" label="Website or portfolio">
          <input id="pf-website" type="url" className={INPUT} placeholder="https://" value={website} onChange={(e) => setWebsite(e.target.value)} />
        </Field>
      </section>
      <Field id="pf-next" label="What you work on next" hint="One milestone per line.">
        <textarea id="pf-next" rows={3} className={INPUT} value={next} onChange={(e) => setNext(e.target.value)} />
      </Field>
      {askChangeNote && (
        <Field id="pf-note" label="What changed?" hint="Shown to CFCI staff and reviewers as the update note.">
          <input id="pf-note" className={INPUT} value={note} onChange={(e) => setNote(e.target.value)} placeholder="For example: added pilot site and tightened the problem statement" />
        </Field>
      )}
      <div className="flex items-center gap-3">
        <button type="submit" disabled={!valid} className="rounded-full bg-navy px-6 py-2.5 font-semibold text-white disabled:opacity-40">
          {submitLabel}
        </button>
        {onSkip && (
          <button type="button" onClick={onSkip} className="px-3 py-2 font-medium text-muted">
            Skip for now
          </button>
        )}
      </div>
    </form>
  );
}
