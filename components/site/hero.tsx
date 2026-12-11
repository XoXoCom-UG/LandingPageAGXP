import { DEMO_REQUEST } from "@/lib/links";
import { Tag } from "@/components/site/ui";

/**
 * The hero: the promise, two buttons, and one product panel that shows the
 * whole flow as the app runs it today (Start workflow, agxp-frontend
 * 2026-12-11) — one prompt goes in, the app picks the consultant and its
 * methods, and every method is drafted from that prompt. The example builds on
 * the app's "AI assistant for the sales team" sample prompt
 * (lib/success-examples.ts), with methods the Digital Transformation Manager
 * really has (lib/agent-types.ts). Illustrative — the caption says so. The
 * eye-catcher is static: a spectrum of light behind the panel, drawn in CSS.
 */
const METHODS = ["Capability Maturity", "Use-Case Prioritization", "Risk Register", "Roadmap"];

const SECTIONS = [
  { name: "Capability Maturity", pct: 75, tone: "green", state: "drafted" },
  { name: "Use-Case Prioritization", pct: 60, tone: "amber", state: "1 question open" },
  { name: "Risk Register", pct: 70, tone: "green", state: "drafted" },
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
          AI Consulting.
          <br />
          Automated to the Right Expert.
        </h1>

        <p className="hero-sub">
          Enter your IT, AI or business challenge. AgentiX analyses it, assigns the right consultant
          and writes the blueprint.
        </p>

        <div className="hero-cta">
          <a href={DEMO_REQUEST} className="btn btn-primary">
            Request a demo
          </a>
          <a href="#features" className="btn btn-ghost">
            Explore the consultants
          </a>
        </div>

        <div className="hero-stage">
          <div className="spectrum" aria-hidden="true" />

          <div
            className="flow"
            role="img"
            aria-label="Example: one prompt goes in, AgentiX assigns a Digital Transformation Manager and four methods, and drafts every method from the prompt"
          >
            <div className="flow-col">
              <p className="flow-head">Input challenge</p>
              <blockquote className="flow-quote">
                &bdquo;We are a 250-person industrial supplier. Our 15 salespeople write every quote by
                hand. We want generative AI to draft them — without putting our ERP or customer data at
                risk. Pilot by March.&ldquo;
              </blockquote>
              <div className="flow-run">
                <span>Run</span>
                <kbd>Ctrl + Enter</kbd>
              </div>
            </div>

            <div className="flow-col">
              <p className="flow-head">
                Assigned consultant <span className="flow-meta">chosen for you</span>
              </p>
              <div className="flow-result">
                <b>Digital Transformation Manager</b>
                <Tag tone="blue">AI</Tag>
              </div>
              <ol className="method-list">
                {METHODS.map((m, i) => (
                  <li key={m}>
                    <span>{i + 1}</span>
                    {m}
                  </li>
                ))}
              </ol>
              <p className="flow-foot">Picked from 86 methods for this project</p>
            </div>

            <div className="flow-col">
              <p className="flow-head">Blueprint</p>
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
