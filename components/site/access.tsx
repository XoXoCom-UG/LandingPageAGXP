import { BETA_EMAIL, BETA_REQUEST } from "@/lib/links";
import { Panel, Section } from "@/components/site/ui";

/**
 * The close. During the closed beta there is no login and no form: the door is
 * an email, opened in the visitor's own mail app — nothing is submitted from
 * this page and nothing is stored.
 */
/** The plans in the app (agxp-frontend lib/plans.ts): new projects a month. */
const PLANS = [
  { k: "Free", v: "1 new project a month" },
  { k: "Mid", v: "4 new projects a month" },
  { k: "Max", v: "15 new projects a month" },
];

export function Access() {
  return (
    <Section
      id="access"
      kicker="Access"
      path="/beta"
      title="Closed beta. Keys handed out in batches."
      lede="During the beta, a key opens your workspace in the app. Write to us and we’ll add you to the next round."
    >
      <div className="split">
        <Panel label="Plans in the app" note="Every project gets its own consultant and its own document.">
          <dl className="facts">
            {PLANS.map(f => (
              <div key={f.k}>
                <dt>{f.k}</dt>
                <dd>{f.v}</dd>
              </div>
            ))}
          </dl>
        </Panel>

        <Panel label="Request a key" className="panel-cta">
          <p className="cta-text">
            Tell us your company and what you’d like to use AgentiX for. That is all we need.
          </p>
          <a href={BETA_REQUEST} className="btn btn-primary btn-block">
            Request a beta key
          </a>
          <p className="cta-note">
            Opens your email app, addressed to <a href={BETA_REQUEST}>{BETA_EMAIL}</a>. We use what you
            send only to answer you — see our <a href="/datenschutz">privacy policy</a>.
          </p>
          <p className="cta-status">
            <span className="dot" /> Closed beta — keys handed out in batches
          </p>
        </Panel>
      </div>
    </Section>
  );
}
