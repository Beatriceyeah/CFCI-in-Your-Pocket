import { DemoUpdate } from "../components/DemoUpdate";
import { ProfileCompact } from "../components/ProfileFields";
import { Pill } from "../components/Pill";
import { useStore } from "../store/StoreContext";
import { ConnectionsSection } from "./team/ConnectionsSection";
import type { Provider } from "../types";

const PROVIDER: Record<Provider, string> = {
  duke_netid: "Duke NetID",
  linkedin: "LinkedIn",
  google: "Google",
};

export function MePage() {
  const { state, dispatch } = useStore();
  const session = state.session;
  if (!session) return null;

  return (
    <div className="flex flex-col gap-5">
      <h1 className="font-display text-2xl font-bold text-navy">My info</h1>
      <section className="flex flex-col gap-3 rounded-2xl bg-surface p-5 ring-1 ring-line">
        <div>
          <p className="font-display text-xl font-semibold text-navy">{session.name}</p>
          <p className="text-muted">{session.roleLabel}</p>
        </div>
        <dl className="grid grid-cols-2 gap-3 text-sm">
          <div>
            <dt className="text-xs font-semibold uppercase tracking-wider text-muted">Signed in with</dt>
            <dd className="font-medium">{PROVIDER[session.provider]}</dd>
          </div>
          {session.persona === "team" && (
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wider text-muted">Email</dt>
              <dd className="break-all font-medium">{session.email}</dd>
            </div>
          )}
          {session.persona === "external" && (
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wider text-muted">Teams helped</dt>
              <dd className="font-medium">{state.evaluations.length}</dd>
            </div>
          )}
        </dl>
      </section>

      {session.persona === "team" && <ConnectionsSection />}

      {session.persona === "external" && (
        <section className="flex flex-col gap-4 rounded-2xl bg-surface p-5 ring-1 ring-line">
          <div>
            <h2 className="font-display text-lg font-semibold text-navy">Your profile</h2>
            <p className="text-sm text-muted">This decides which teams show up first. You can change it any time.</p>
          </div>
          <ProfileCompact draft={state.profile} onChange={(patch) => dispatch({ type: "set_profile", patch: { ...patch, done: true } })} />
        </section>
      )}

      <div className="flex flex-wrap items-center gap-3">
        <button type="button" onClick={() => dispatch({ type: "logout" })} className="rounded-full px-5 py-2.5 font-semibold text-royal ring-1 ring-royal">
          Sign out
        </button>
        <button type="button" onClick={() => dispatch({ type: "reset" })} className="px-3 py-2 text-sm font-medium text-muted">
          Reset demo data
        </button>
        <Pill>Demo build</Pill>
      </div>
      {session.persona === "external" && (
        <section className="flex flex-col gap-2 rounded-2xl bg-canvas p-4 ring-1 ring-line">
          <p className="text-xs font-semibold uppercase tracking-wider text-muted">For the demo</p>
          <DemoUpdate />
        </section>
      )}
    </div>
  );
}
