import { useCallback, useMemo, useState } from "react";
import { IntroButton, IntroSheet } from "../../components/ConnectBox";
import { Icon } from "../../components/Icon";
import { INDUSTRIES, needsLine } from "../../data/profile";
import { MatchBreakdown } from "../../components/MatchBreakdown";
import { ProductInfoSheet } from "../../components/ProductInfoSheet";
import { SwipeDeck } from "../../components/SwipeDeck";
import { Toast } from "../../components/Toast";
import { SKIP_REASONS } from "../../data/dimensions";
import { matchScore, type MatchProfile } from "../../lib/match";
import { isListed, wasUpdatedRecently } from "../../lib/analytics";
import { buildFeed } from "../../lib/feed";
import { updatedPassedForViewer } from "../../lib/updates";
import { isFeatured } from "../../lib/order";
import { useStore } from "../../store/StoreContext";
import type { Product } from "../../types";

interface Props {
  onGoReviews: () => void;
}

// `id` is new for every swipe, so each pop-up starts with its own countdown instead of inheriting the last one's.
type ToastState = { id: number; kind: "saved" | "skipped"; product: Product } | null;

export function BrowsePage({ onGoReviews }: Props) {
  const { state, dispatch } = useStore();
  // The profile (onboarding, My info) only moves ventures up the ranking. Nothing is hidden.
  const profile: MatchProfile = useMemo(
    () => ({
      tech: state.profile.tech,
      industries: state.profile.industries,
      expertise: state.profile.expertise,
      roles: state.profile.roles,
    }),
    [state.profile],
  );
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState<{ product: Product; focus: boolean } | null>(null);
  const [intro, setIntro] = useState<Product | null>(null);
  const [toast, setToast] = useState<ToastState>(null);
  const [skipTagged, setSkipTagged] = useState(false);
  const [whyOpen, setWhyOpen] = useState(false);
  const [reasonsOpen, setReasonsOpen] = useState(false);
  const [returning, setReturning] = useState<{ productId: string; direction: "left" | "right" } | null>(null);

  // The card stack. Searching never touches it: results open in their own list.
  const queue = useMemo(
    () =>
      buildFeed({
        products: state.products,
        swipes: state.swipes,
        evaluations: state.evaluations,
        seen: state.seen,
        profile,
      }),
    [state.products, state.swipes, state.evaluations, state.seen, profile],
  );

  // The search results: every listed team that fits the words, best match first, whatever you did with it before.
  const q = query.trim().toLowerCase();
  const results = useMemo(() => {
    if (!q) return [];
    const text = (p: Product) =>
      [p.name, p.tagline, p.pitchProblem, p.pitchSolution, ...(p.industries ?? []).map((i) => INDUSTRIES.find((x) => x.key === i)?.label ?? ""), ...(p.tech ?? []), needsLine(p), ...p.team.map((t) => `${t.name} ${t.role}`)]
        .join(" ")
        .toLowerCase();
    return state.products
      .filter((p) => isListed(p) && text(p).includes(q))
      .map((p) => ({ p, score: matchScore(p, profile).score }))
      .sort((a, b) => b.score - a.score)
      .map((x) => x.p);
  }, [q, state.products, profile]);
  const statusOf = (id: string): string =>
    state.evaluations.some((e) => e.productId === id) ? "Helping" : state.swipes[id]?.direction === "right" ? "Saved" : state.swipes[id]?.direction === "left" ? "Passed" : "";

  // Ventures you passed on come round again. Say so, otherwise a card you just skipped reappearing looks like a bug.
  const passedIds = useMemo(
    () => new Set(Object.values(state.swipes).filter((sw) => sw.direction === "left").map((sw) => sw.productId)),
    [state.swipes],
  );
  const updatedPassedIds = useMemo(
    () => new Set(updatedPassedForViewer(state).map((p) => p.id)),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [state.products, state.swipes, state.evaluations, state.seen],
  );
  const topCard = queue[0];
  const loopNotice = !topCard || !passedIds.has(topCard.id)
    ? null
    : updatedPassedIds.has(topCard.id)
      ? "You passed on this one. The team has updated it since."
      : "That's all the new teams. Here are the ones you passed on.";

  // One plain line under the card saying why it is first. Empty when the profile says nothing about it.
  const topMatch = useMemo(() => {
    if (!topCard) return null;
    const baseline = state.seen[topCard.id] ?? state.swipes[topCard.id]?.version;
    const updatedSinceSeen = baseline !== undefined && (topCard.version ?? 1) > baseline;
    return matchScore(topCard, profile, { updatedSinceSeen });
  }, [topCard, profile, state.seen, state.swipes]);

  const featured: ReadonlySet<string> = useMemo(
    () => new Set(queue.filter((p) => isFeatured(p)).map((p) => p.id)),
    [queue],
  );
  const updated: ReadonlySet<string> = useMemo(
    () => new Set(queue.filter((p) => wasUpdatedRecently(p)).map((p) => p.id)),
    [queue],
  );

  const swipe = useCallback(
    (product: Product, direction: "left" | "right") => {
      dispatch({ type: "swipe", productId: product.id, direction });
      setReturning(null);
      setOpen(null);
      setSkipTagged(false);
      setReasonsOpen(false);
      setToast({ id: Date.now(), kind: direction === "right" ? "saved" : "skipped", product });
    },
    [dispatch],
  );

  const openProduct = (product: Product, focus = false) => {
    dispatch({ type: "record_open", productId: product.id });
    setOpen({ product, focus });
  };

  const dismiss = useCallback(() => setToast(null), []);

  const undo = (product: Product) => {
    // The card flies back in from the side it was swiped to (left = skipped, right = review later).
    setReturning({ productId: product.id, direction: toast?.kind === "skipped" ? "left" : "right" });
    window.setTimeout(() => setReturning(null), 500);
    dispatch({ type: "undo_swipe", productId: product.id });
    setToast(null);
  };

  // Both outcomes float at the top in the same style. Not interested only says "Why?" until it is tapped.
  const floatNote =
    toast?.kind === "skipped" ? (
      <Toast key={toast.id} onDismiss={dismiss} seconds={skipTagged ? 1.5 : reasonsOpen ? 6 : 2}>
        {skipTagged ? (
          <p className="pr-8 font-semibold">Thanks, noted.</p>
        ) : (
          <>
            <p className="min-w-0 pr-7 leading-snug">
              <span className="text-base font-semibold">{toast.product.name}</span>{" "}
              <span className="text-sm text-white/70">passed</span>
            </p>
            <div className="flex items-center gap-4">
              <button
                type="button"
                aria-expanded={reasonsOpen}
                onClick={() => setReasonsOpen((o) => !o)}
                className="flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 font-semibold text-navy"
              >
                Pick a reason
                <span className={`inline-block text-xs transition-transform ${reasonsOpen ? "rotate-180" : ""}`}>▾</span>
              </button>
              <button type="button" className="text-white/75 underline underline-offset-2" onClick={() => undo(toast.product)}>
                Undo
              </button>
            </div>
            {reasonsOpen && (
              <div className="anim-fade flex flex-wrap gap-1.5">
                {SKIP_REASONS.map((r) => (
                  <button
                    key={r.key}
                    type="button"
                    className="rounded-full bg-white/15 px-3 py-1.5 hover:bg-white/25"
                    onClick={() => {
                      dispatch({ type: "tag_skip", productId: toast.product.id, reason: r.key });
                      setSkipTagged(true);
                    }}
                  >
                    {r.label}
                  </button>
                ))}
              </div>
            )}
          </>
        )}
      </Toast>
    ) : toast?.kind === "saved" ? (
      <Toast key={toast.id} onDismiss={dismiss} seconds={2}>
        <p className="min-w-0 pr-7 leading-snug">
          <span className="text-base font-semibold">{toast.product.name}</span>{" "}
          <span className="text-sm text-white/70">saved to My teams</span>
        </p>
        <div className="flex items-center gap-4">
          <button
            type="button"
            className="rounded-full bg-white px-3.5 py-1.5 font-semibold text-navy"
            onClick={() => {
              setToast(null);
              onGoReviews();
            }}
          >
            Offer help
          </button>
          <button type="button" className="text-white/75 underline underline-offset-2" onClick={() => undo(toast.product)}>
            Undo
          </button>
        </div>
      </Toast>
    ) : null;

  return (
    // A plain white page, like onboarding; it cancels the app's grey canvas on this screen.
    <div className="-mx-4 -mb-24 -mt-4 flex min-h-0 flex-1 flex-col bg-white px-4 pb-24 pt-4">
    <div className="flex min-h-0 flex-1 flex-col gap-3">
      {floatNote && (
        // Zero-height sticky anchor, so the note floats over the page instead of pushing the card down.
        <div className="sticky top-0 z-30 -mb-3 h-0">
          <div className="absolute inset-x-0 top-0 flex justify-center">{floatNote}</div>
        </div>
      )}
      <label className="relative block" htmlFor="browse-search">
        <span className="sr-only">Search teams</span>
        <Icon name="search" className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-muted" />
        <input
          id="browse-search"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search teams or industries"
          className="w-full rounded-full border border-line bg-white py-3 pl-12 pr-4 text-[0.95rem] shadow-sm"
        />
      </label>

      {q ? (
        // Results open in their own list; tap a team to read about it and decide, exactly as from the card.
        results.length ? (
          <ul className="flex flex-col gap-2.5 pb-2" aria-label="Search results">
            <li className="px-1 text-sm text-muted">
              {results.length} {results.length === 1 ? "team" : "teams"} for "{query.trim()}"
            </li>
            {results.map((p) => {
              const status = statusOf(p.id);
              return (
                <li key={p.id}>
                  <button
                    type="button"
                    onClick={() => openProduct(p)}
                    className="flex w-full flex-col gap-1.5 rounded-2xl bg-white p-4 text-left shadow-[0_10px_24px_-16px_rgba(0,40,100,0.35)] ring-1 ring-line"
                  >
                    <span className="flex items-start justify-between gap-3">
                      <span className="font-display text-[1.05rem] font-bold leading-tight text-navy">{p.name}</span>
                      {status && <span className="shrink-0 rounded-full bg-royal/10 px-2.5 py-0.5 text-xs font-semibold text-navy">{status}</span>}
                    </span>
                    <span className="line-clamp-2 text-[0.92rem] leading-snug text-ink/85">{p.tagline}</span>
                    {needsLine(p) && <span className="text-xs leading-snug text-muted">Looking for {needsLine(p)}</span>}
                  </button>
                </li>
              );
            })}
          </ul>
        ) : (
          <div className="flex flex-1 flex-col items-center justify-center gap-3 rounded-card bg-white p-8 text-center ring-1 ring-line">
            <h2 className="font-display text-xl font-bold text-navy">No teams match</h2>
            <p className="max-w-xs text-muted">Try a different word.</p>
            <button type="button" onClick={() => setQuery("")} className="whitespace-nowrap rounded-full px-4 py-2 font-medium text-royal ring-1 ring-royal">
              Clear search
            </button>
          </div>
        )
      ) : queue.length ? (
        <SwipeDeck
          products={queue}
          onSwipe={swipe}
          onOpen={(p) => openProduct(p)}
          onIntro={setIntro}
          paused={!!open || !!intro}
          featured={featured}
          updated={updated}
          returning={returning}
          below={
            topMatch && !loopNotice ? (
              <button
                type="button"
                onClick={() => setWhyOpen(true)}
                className="mx-auto -mt-1 pb-1 text-[0.78rem] text-muted underline decoration-muted/40 underline-offset-2 hover:text-navy"
              >
                How was this ranked?
              </button>
            ) : undefined
          }
          // Below the card, so the pop-up that floats over the top of the page never covers it.
          caption={
            loopNotice ? (
              <p
                key={loopNotice}
                role="status"
                className="anim-fade -mb-1 px-2 text-center text-[0.82rem] leading-snug text-navy"
              >
                <Icon name="refresh" className="mr-1.5 inline size-4 align-text-bottom text-royal" />
                {loopNotice}
              </p>
            ) : undefined
          }
        />
      ) : (
        <div className="flex flex-1 flex-col items-center justify-center gap-3 rounded-card bg-surface p-8 text-center ring-1 ring-line">
          <h2 className="font-display text-xl font-bold text-navy">You have seen every team</h2>
          <p className="max-w-xs text-muted">Your saved teams are in My teams.</p>
          <div className="flex gap-2">
            <button type="button" onClick={onGoReviews} className="whitespace-nowrap rounded-full bg-navy px-4 py-2 font-medium text-white">
              Open My teams
            </button>
          </div>
        </div>
      )}

      {open && (
        <ProductInfoSheet
          product={open.product}
          feedback
          focusFeedback={open.focus}
          onClose={() => setOpen(null)}
          introAction={<IntroButton product={open.product} onOpen={() => setIntro(open.product)} />}
          footer={(done) => (
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => swipe(open.product, "left")}
                className="flex-1 whitespace-nowrap rounded-full px-2 py-2.5 text-sm font-semibold text-ink ring-1 ring-line"
              >
                Pass
              </button>
              {state.evaluations.some((e) => e.productId === open.product.id) ? (
                // Once you have written something the venture is already in My reviews, so this is where you finish.
                <button
                  type="button"
                  onClick={done}
                  className="flex-1 whitespace-nowrap rounded-full bg-navy px-2 py-2.5 text-sm font-semibold text-white"
                >
                  Done
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => swipe(open.product, "right")}
                  className="flex flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-full bg-interest px-2 py-2.5 text-sm font-semibold text-white"
                >
                  <Icon name="eye" className="size-4" />
                  Save
                </button>
              )}
            </div>
          )}
        />
      )}
      {intro && <IntroSheet product={intro} onClose={() => setIntro(null)} />}
      {whyOpen && topCard && topMatch && <MatchBreakdown product={topCard} match={topMatch} onClose={() => setWhyOpen(false)} />}
    </div>
    </div>
  );
}
