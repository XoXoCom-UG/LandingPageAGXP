import { BETA_EMAIL, BETA_REQUEST, BRIEFING_REQUEST } from "@/lib/links";
import { Section, Tag } from "@/components/site/ui";

/**
 * Enterprise, the section the strategy board asks for. The deployment model
 * maps onto the plans the app really has (agxp-frontend lib/plans.ts: new
 * projects a month), so every phase can be bought today. "Request a briefing"
 * is an email, not a form — no backend, nothing stored on this page. The
 * board's SLA figure is left out until there is a contract behind it.
 */
const PHASES = [
  { phase: "Phase 1", name: "Pilot", plan: "Free", n: 1, line: "One real project to see the result." },
  { phase: "Phase 2", name: "Team rollout", plan: "Mid", n: 4, line: "A department plans its projects with it." },
  { phase: "Phase 3", name: "Organisation", plan: "Max", n: 15, line: "IT, AI and business teams on one platform." },
];

export function Enterprise() {
  return (
    <Section
      id="enterprise"
      kicker="Enterprise"
      path="/enterprise"
      title="Consulting scale for the entire organisation."
      lede="Let IT and business teams plan their own transformation projects — and start small."
    >
      <div className="ent">
        <div className="card">
          <h3 className="card-title">Deployment model</h3>
          <ol className="phases">
            {PHASES.map((p, i) => (
              <li key={p.phase} className={i === 0 ? "is-on" : undefined}>
                <span className="phase-step">{p.phase}</span>
                <div className="phase-body">
                  <b>{p.name}</b>
                  <span>{p.line}</span>
                </div>
                <div className="phase-n">
                  <b>{p.n}</b>
                  <span>new {p.n === 1 ? "project" : "projects"} / month</span>
                </div>
                <Tag tone={i === 0 ? "green" : "plain"}>{p.plan}</Tag>
              </li>
            ))}
          </ol>
        </div>

        <div className="cta-card">
          <h3>Request a briefing</h3>
          <p>Tell us about your organisation and we’ll get back to you.</p>
          <p className="brief-label">Your email will ask for</p>
          <ul className="brief-fields">
            <li>Company</li>
            <li>Area — IT, AI or business</li>
            <li>Number of users</li>
          </ul>
          <a href={BRIEFING_REQUEST} className="btn btn-primary btn-block">
            Request a briefing
          </a>
          <a href={BETA_REQUEST} className="btn btn-ghost btn-block">
            Or request a beta key
          </a>
          <p className="cta-note">
            <span className="dot" /> Closed beta. Both open your email app, to{" "}
            <a href={BRIEFING_REQUEST}>{BETA_EMAIL}</a> — used only to answer you (
            <a href="/datenschutz">privacy policy</a>).
          </p>
        </div>
      </div>
    </Section>
  );
}
