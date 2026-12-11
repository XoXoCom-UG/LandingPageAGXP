import { Section, Tag } from "@/components/site/ui";
import { IconArrow } from "@/components/site/icons";

/**
 * What "a consultant generated for your project" means, as the app does it
 * (agxp-frontend, 2026-12-10/11):
 *   1. Project Context Builder (lib/project-context.ts) — your own words are the
 *      only facts, each with the quote it rests on; what it concludes itself is
 *      kept apart as an assumption; what is unknown stays empty, never guessed.
 *   2. The consultant is configured from the project and its methods.
 *   3. Method filter + Consulting Planner (lib/method-filter.ts,
 *      lib/consulting-planner.ts) — methods that cannot fit are taken out, the
 *      rest ranked, and each selected method comes with a priority, a reason
 *      and the decision it supports; missing information becomes questions.
 * The example builds on the app's sales-team sample prompt; it is illustrative.
 */
const FACTS = [
  { fact: "15 salespeople", quote: "Our 15 salespeople" },
  { fact: "Every quote written by hand", quote: "write every quote by hand" },
  { fact: "ERP and customer data must stay safe", quote: "without putting our ERP or customer data at risk" },
];

const PLAN = [
  { name: "Capability Maturity", prio: "essential", why: "Where sales and IT really stand today." },
  { name: "Use-Case Prioritization", prio: "essential", why: "Which quotes AI should draft first." },
  { name: "Risk Register", prio: "essential", why: "Your ERP and customer data, protected by design." },
  { name: "Roadmap", prio: "essential", why: "From a pilot in March to the whole team." },
  { name: "Lexicon", prio: "supporting", why: "Explains every term on the way." },
];

const LEFT_OUT = ["Lean Canvas", "MVP Core Loop", "Competitor Benchmark"];

export function Consultant() {
  return (
    <Section
      id="consultant"
      kicker="Your consultant"
      path="/generated"
      title={
        <>
          Not a chatbot.
          <br />
          A consultant generated for your project.
        </>
      }
      lede="AgentiX reads your challenge, builds a consultant around exactly that, and picks the methods that fit — carefully, each one for a reason."
    >
      <div className="gen">
        {/* 1 — read */}
        <div className="card gen-card">
          <p className="gen-step"><span>1</span> Reads your project</p>
          <div className="gen-block">
            <p className="gen-label">Goal</p>
            <p className="gen-value">Generative AI drafts sales quotes — safely</p>
          </div>
          <div className="gen-block">
            <p className="gen-label">Facts — only your words</p>
            <ul className="facts-q">
              {FACTS.map(f => (
                <li key={f.fact}>
                  <b>{f.fact}</b>
                  <span>&bdquo;{f.quote}&ldquo;</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="gen-block gen-assume">
            <p className="gen-label">Assumption — kept apart</p>
            <p>Many quotes reuse the same structure</p>
            <Tag tone="violet">to confirm</Tag>
          </div>
          <div className="gen-row">
            <span className="gen-label">Budget</span>
            <Tag tone="amber">unknown — will ask</Tag>
          </div>
        </div>

        <span className="gen-arrow" aria-hidden="true"><IconArrow size={18} /></span>

        {/* 2 — build */}
        <div className="card gen-card gen-center">
          <p className="gen-step"><span>2</span> Builds your consultant</p>
          <div className="consultant-badge">
            <span className="avatar avatar-lg">DT</span>
            <b>Digital Transformation Manager</b>
            <span>for generative AI in B2B sales</span>
          </div>
          <div className="gen-chips">
            <span className="chip">B2B sales</span>
            <span className="chip">Quote drafting</span>
            <span className="chip">ERP-safe</span>
            <span className="chip">Pilot by March</span>
          </div>
          <p className="gen-foot">Generated for this project — not picked from a menu.</p>
        </div>

        <span className="gen-arrow" aria-hidden="true"><IconArrow size={18} /></span>

        {/* 3 — choose */}
        <div className="card gen-card">
          <p className="gen-step"><span>3</span> Chooses the methods</p>
          <div className="funnel" aria-hidden="true">
            <span>86 methods</span>
            <i />
            <span>fit checked</span>
            <i />
            <b>5 chosen</b>
          </div>
          <ol className="plan-list">
            {PLAN.map(m => (
              <li key={m.name}>
                <div>
                  <b>{m.name}</b>
                  <Tag tone={m.prio === "essential" ? "blue" : "plain"}>{m.prio}</Tag>
                </div>
                <span>{m.why}</span>
              </li>
            ))}
          </ol>
          <p className="left-out">
            Left out:{" "}
            {LEFT_OUT.map(m => (
              <s key={m}>{m}</s>
            ))}
          </p>
        </div>
      </div>

      <ul className="gen-trust">
        <li><b>Your words are the facts.</b> Nothing about your company is made up.</li>
        <li><b>Unknowns stay open.</b> They become questions, not guesses.</li>
        <li><b>Every method has a reason.</b> What does not fit is left out.</li>
      </ul>
      <p className="stage-caption">Illustrative example, based on one of the app’s sample prompts.</p>
    </Section>
  );
}
