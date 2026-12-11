import { Panel, Section, Tag } from "@/components/site/ui";

/**
 * Features, as the app works since the Start workflow refactor (agxp-frontend,
 * 2026-12-10/11): there are no consultant types to choose any more — the app
 * reads the prompt, picks an expertise profile and the methods (from the 86 in
 * lib/method-registry.ts) and drafts the "Consulting Methods" document. Every
 * item here exists in the app today; if the catalog changes, change this file.
 */
const PROFILES = [
  { name: "Strategy Consultant", focus: "Strategy & AI transformation" },
  { name: "Business Analyst", focus: "Requirements & processes" },
  { name: "Digital Transformation Manager", focus: "Roadmap & adoption" },
  { name: "Data Scientist", focus: "Data & machine learning" },
  { name: "Product Manager", focus: "Product & users" },
  { name: "Solution Architect", focus: "Systems & integration" },
  { name: "Enterprise Architect", focus: "Enterprise IT & governance" },
  { name: "Startup CTO", focus: "Startup tech & shipping" },
  { name: "Change Manager", focus: "Change & adoption" },
];

const METHODS = [
  "SWOT",
  "As-Is / To-Be",
  "Gap Analysis + Action Plan",
  "Build / Buy / Partner Matrix",
  "Use-Case Prioritization",
  "Roadmap",
  "SMART Goals",
  "Scenario Planning",
  "Lean Canvas",
  "Data Readiness",
];

const LIST = [
  {
    title: "One prompt is enough",
    text: "Write your problem the way you would explain it to a colleague. No forms, no settings, no choosing.",
  },
  {
    title: "The plan is chosen for you",
    text: "AgentiX reads your project, picks the consultant and the methods that fit it, and leaves out the rest.",
  },
  {
    title: "The document writes itself",
    text: "Every method is drafted from your first prompt. You see what each one already covers and what is still missing.",
  },
  {
    title: "Refine what matters",
    text: "Answer your consultant’s questions, or refine or rewrite a single method. The document follows your answers.",
  },
  {
    title: "An Assistant beside you",
    text: "Select any term and ask the Assistant to explain it. No consulting vocabulary needed.",
  },
  {
    title: "German and English, desktop and phone",
    text: "The app speaks both languages and installs on iPhone and Android from the home screen.",
  },
];

export function Features() {
  return (
    <Section
      id="features"
      kicker="Features"
      path="/features"
      title="It does the work for you."
      lede="You bring the problem. AgentiX brings the consultant, the plan and the document — and keeps them up to date as you answer."
    >
      <div className="grid-3">
        <Panel label="Prompt Pad" note="Where every project starts.">
          <div className="pad">
            <p className="pad-field">Type here to get an initial AgentiX consultation…</p>
            <div className="pad-bar">
              <span>Not sure what to write?</span>
              <span className="pad-run">Run</span>
            </div>
          </div>
          <ul className="blocks">
            <li>
              <b>Prompt Library</b>
              <Tag tone="plain">Lists to fill in</Tag>
            </li>
            <li>
              <b>Quick questions</b>
              <Tag tone="plain">A few clicks</Tag>
            </li>
            <li>
              <b>Sample prompts</b>
              <Tag tone="plain">Use and edit</Tag>
            </li>
          </ul>
        </Panel>

        <Panel label="Your consultant" note="One expertise profile, chosen to fit your project.">
          <table className="table">
            <tbody>
              {PROFILES.map(p => (
                <tr key={p.name}>
                  <td>
                    <b>{p.name}</b>
                    <span>{p.focus}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="panel-foot">Plus simpler profiles for first ideas, in plain words.</p>
        </Panel>

        <Panel label="Consulting methods" note="86 proven methods. Your project gets the ones it needs.">
          <ul className="chips">
            {METHODS.map(m => (
              <li key={m}>{m}</li>
            ))}
            <li className="chip-more">+ 76 more</li>
          </ul>
          <ul className="blocks">
            <li>
              <b>Coverage per method</b>
              <Tag tone="green">%</Tag>
            </li>
            <li>
              <b>Refine</b>
              <Tag tone="blue">one method</Tag>
            </li>
            <li>
              <b>Write again</b>
              <Tag tone="violet">from scratch</Tag>
            </li>
          </ul>
        </Panel>
      </div>

      <ul className="feature-list">
        {LIST.map((f, i) => (
          <li key={f.title}>
            <span className="feature-index">{String(i + 1).padStart(2, "0")}</span>
            <h3>{f.title}</h3>
            <p>{f.text}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
