import { BETA_EMAIL, BETA_REQUEST } from "@/lib/links";
import { Section } from "@/components/site/ui";

/**
 * The close. Plans as the app has them (agxp-frontend lib/plans.ts: new
 * projects a month), and the beta door — an email opened in the visitor's own
 * mail app; nothing is submitted from this page and nothing is stored.
 */
const PLANS = [
  { name: "Free", n: 1 },
  { name: "Mid", n: 4 },
  { name: "Max", n: 15 },
];

export function Access() {
  return (
    <Section id="access" kicker="Access" path="/beta" title="Closed beta. Keys handed out in batches.">
      <div className="access">
        <ul className="plans">
          {PLANS.map(p => (
            <li key={p.name} className="plan">
              <span className="plan-name">{p.name}</span>
              <b>{p.n}</b>
              <span>new {p.n === 1 ? "project" : "projects"} a month</span>
            </li>
          ))}
        </ul>

        <div className="cta-card">
          <h3>
            <span className="dot" /> Get a beta key
          </h3>
          <p>Tell us your company and what you’d use AgentiX for.</p>
          <a href={BETA_REQUEST} className="btn btn-primary btn-block">
            Request a beta key
          </a>
          <p className="cta-note">
            Opens your email app, to <a href={BETA_REQUEST}>{BETA_EMAIL}</a>. Used only to answer you —{" "}
            <a href="/datenschutz">privacy policy</a>.
          </p>
        </div>
      </div>
    </Section>
  );
}
