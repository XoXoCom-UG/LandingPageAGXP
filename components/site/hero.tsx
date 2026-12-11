import { BETA_REQUEST } from "@/lib/links";
import { Tag } from "@/components/site/ui";

/**
 * The hero: the promise in two lines, two buttons, and one product panel that
 * shows the whole idea at once — a challenge goes in, the interview works it
 * through, two documents come out. The eye-catcher is static: a spectrum of
 * light behind the panel, drawn once in CSS.
 */
const STATIONS = [
  { name: "Current process", state: "done" },
  { name: "People & systems", state: "done" },
  { name: "Pain points", state: "active" },
  { name: "Target state", state: "open" },
  { name: "Success metrics", state: "open" },
] as const;

export function Hero() {
  return (
    <section className="hero">
      <div className="hero-grid" aria-hidden="true" />
      <div className="shell hero-inner">
        <p className="hero-badge">
          <span className="dot" /> Closed beta · Beta keys handed out in batches
        </p>

        <h1 className="h1">
          Your transformation project.
          <br />
          Planned with an AI Consultant and an AI Coach.
        </h1>

        <p className="hero-sub">
          Describe your IT, AI or business challenge. Two AI agents interview you station by station
          and turn your answers into a transformation concept and a change plan.
        </p>

        <div className="hero-cta">
          <a href={BETA_REQUEST} className="btn btn-primary">
            Request a beta key
          </a>
          <a href="#features" className="btn btn-ghost">
            Explore the features
          </a>
        </div>

        <div className="hero-stage">
          <div className="spectrum" aria-hidden="true" />

          <div className="flow" role="img" aria-label="Example: a challenge goes in, the interview works through it, two documents come out">
            <div className="flow-col">
              <p className="flow-head">Input challenge</p>
              <blockquote className="flow-quote">
                &bdquo;How do we bring generative AI into our B2B sales process without putting our core
                IT at risk?&ldquo;
              </blockquote>
              <p className="flow-row">
                <span>[TYPE: NATURAL_LANGUAGE]</span>
              </p>
              <p className="flow-row">
                <span>[PROFILE: AI_STRATEGY_CONSULTANT]</span>
              </p>
            </div>

            <div className="flow-col">
              <p className="flow-head">
                Interview <span className="flow-meta">station 3 of 8</span>
              </p>
              <ul className="stations">
                {STATIONS.map(s => (
                  <li key={s.name} className={`station is-${s.state}`}>
                    <span className="station-mark" />
                    {s.name}
                    {s.state === "active" && <em>asking…</em>}
                  </li>
                ))}
              </ul>
              <div className="progress" aria-hidden="true">
                <span style={{ width: "38%" }} />
              </div>
            </div>

            <div className="flow-col">
              <p className="flow-head">Output</p>
              <div className="flow-result">
                <b>Transformation concept</b>
                <Tag tone="blue">Consultant</Tag>
              </div>
              <div className="flow-result">
                <b>Change plan</b>
                <Tag tone="violet">Coach</Tag>
              </div>
              <ul className="flow-docs">
                <li>
                  <span>[DOC]</span> Goals &amp; KPIs <Tag tone="green">ready</Tag>
                </li>
                <li>
                  <span>[DOC]</span> Roadmap with owners <Tag tone="amber">drafting</Tag>
                </li>
                <li>
                  <span>[DOC]</span> Risks &amp; stakeholders <Tag tone="amber">drafting</Tag>
                </li>
              </ul>
            </div>
          </div>
          <p className="stage-caption">Illustrative example of one project in the app.</p>
        </div>
      </div>
    </section>
  );
}
