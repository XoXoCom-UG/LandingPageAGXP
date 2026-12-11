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
              <dl className="flow-meta-list">
                <div>
                  <dt>Input</dt>
                  <dd>Your own words</dd>
                </div>
                <div>
                  <dt>Consultant</dt>
                  <dd>AI Strategy Consultant</dd>
                </div>
                <div>
                  <dt>Coach</dt>
                  <dd>Change Management Coach</dd>
                </div>
              </dl>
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
                  <DocIcon /> Goals &amp; KPIs <Tag tone="green">ready</Tag>
                </li>
                <li>
                  <DocIcon /> Roadmap with owners <Tag tone="amber">drafting</Tag>
                </li>
                <li>
                  <DocIcon /> Risks &amp; stakeholders <Tag tone="amber">drafting</Tag>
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

function DocIcon() {
  return (
    <svg className="doc-icon" width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M4 1.75h5.5L12.25 4.5v9.75H4z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" />
      <path d="M9.25 1.75V4.75h3M6 8h4.5M6 10.75h4.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}
