import { Section } from "@/components/site/ui";

/**
 * The comparison row the growth report asked for (2026-12-11). Deliberately
 * against a category — a general-purpose AI chat — and not against a named
 * product: comparative advertising about a named competitor has to be
 * verifiable and objective (§ 6 UWG), and that is a separate piece of work.
 * Every AgentiX cell is something the app does today.
 */
const ROWS = [
  { k: "Where you start", us: "One description of your problem", them: "You write every prompt yourself" },
  { k: "Expertise", us: "A consultant generated for your project", them: "One general assistant for everything" },
  { k: "Method", us: "Chosen from 86 consulting methods", them: "Only if you know which to ask for" },
  { k: "Facts", us: "Only what you wrote — unknowns are asked", them: "Gaps can be filled with guesses" },
  { k: "Result", us: "A structured blueprint, Word or Markdown", them: "A chat history to copy from" },
];

export function Compare() {
  return (
    <Section id="compare" kicker="Why AgentiX" path="/compare" title="Why not just ask a chatbot?">
      <div className="compare" role="table" aria-label="AgentiX compared with a general AI chat">
        <div className="compare-row compare-head" role="row">
          <span role="columnheader" />
          <span role="columnheader" className="compare-us">AgentiX</span>
          <span role="columnheader">General AI chat</span>
        </div>
        {ROWS.map(r => (
          <div key={r.k} className="compare-row" role="row">
            <span role="rowheader" className="compare-k">{r.k}</span>
            <span role="cell" className="compare-us">
              <Check /> {r.us}
            </span>
            <span role="cell" className="compare-them">
              <Dash /> {r.them}
            </span>
          </div>
        ))}
      </div>
    </Section>
  );
}

function Check() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m5 12.5 4.5 4.5L19 7.5" />
    </svg>
  );
}

function Dash() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
      <path d="M7 12h10" />
    </svg>
  );
}
