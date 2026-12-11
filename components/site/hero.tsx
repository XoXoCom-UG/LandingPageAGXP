import { BETA_REQUEST } from "@/lib/links";
import { Tag } from "@/components/site/ui";

/**
 * The hero: the promise, two buttons, and one product panel that shows the
 * whole flow as the app runs it today (Start workflow, agxp-frontend
 * 2026-12-11) — one prompt goes in, the app picks the consultant and its
 * methods, and every method is drafted from that prompt. The example is the
 * app's own "Less bread thrown away" success example (lib/success-examples.ts)
 * with the Data Scientist's real primary methods. The eye-catcher is static: a
 * spectrum of light behind the panel, drawn once in CSS.
 */
const METHODS = ["Problem Framing", "Data Readiness", "Model Options", "Lexicon"];

const SECTIONS = [
  { name: "Problem Framing", pct: 80, tone: "green", state: "drafted" },
  { name: "Data Readiness", pct: 55, tone: "amber", state: "1 question open" },
  { name: "Model Options", pct: 70, tone: "green", state: "drafted" },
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
          Describe your project.
          <br />
          AgentiX does the consulting.
        </h1>

        <p className="hero-sub">
          Type your challenge in your own words. AgentiX chooses the right consultant, picks the
          methods your project needs and writes the whole document for you — from your first prompt.
        </p>

        <div className="hero-cta">
          <a href={BETA_REQUEST} className="btn btn-primary">
            Request a beta key
          </a>
          <a href="#how" className="btn btn-ghost">
            See how it works
          </a>
        </div>

        <div className="hero-stage">
          <div className="spectrum" aria-hidden="true" />

          <div
            className="flow"
            role="img"
            aria-label="Example: one prompt goes in, AgentiX picks a Data Scientist and four methods, and drafts every method from the prompt"
          >
            <div className="flow-col">
              <p className="flow-head">Your prompt</p>
              <blockquote className="flow-quote">
                &bdquo;We run 12 bakeries with 80 employees, and today we throw away too much bread. We
                want AI to predict how much each shop should bake every day.&ldquo;
              </blockquote>
              <div className="flow-run">
                <span>Run</span>
                <kbd>Ctrl + Enter</kbd>
              </div>
            </div>

            <div className="flow-col">
              <p className="flow-head">
                Your consultant <span className="flow-meta">chosen for you</span>
              </p>
              <div className="flow-result">
                <b>Data Scientist</b>
                <Tag tone="blue">Data &amp; ML</Tag>
              </div>
              <ol className="method-list">
                {METHODS.map((m, i) => (
                  <li key={m}>
                    <span>{i + 1}</span>
                    {m}
                  </li>
                ))}
              </ol>
              <p className="flow-foot">4 of 86 methods, picked for this project</p>
            </div>

            <div className="flow-col">
              <p className="flow-head">Your document</p>
              <ul className="doc-sections">
                {SECTIONS.map(s => (
                  <li key={s.name}>
                    <div className="doc-row">
                      <DocIcon />
                      <b>{s.name}</b>
                      <Tag tone={s.tone}>{s.state}</Tag>
                    </div>
                    <div className="progress" aria-hidden="true">
                      <span style={{ width: `${s.pct}%` }} />
                    </div>
                  </li>
                ))}
              </ul>
              <p className="flow-foot">Written in full from the first prompt</p>
            </div>
          </div>
          <p className="stage-caption">Illustrative example, based on one of the app&rsquo;s sample prompts.</p>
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
