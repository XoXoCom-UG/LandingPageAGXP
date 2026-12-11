import { Panel, Section, Tag } from "@/components/site/ui";

/**
 * Features first, as the strategy board asks: three product panels with the
 * real profiles, stations and document blocks, then a plain list of what sets
 * the app apart. Every item here exists in the app today.
 */
const PROFILES = [
  { name: "AI Strategy Consultant", focus: "Strategy & AI transformation", seat: "consultant" },
  { name: "Business Analyst", focus: "Process & requirements", seat: "consultant" },
  { name: "Solution Architect", focus: "Systems & integration", seat: "consultant" },
  { name: "Change Management Coach", focus: "Change & adoption", seat: "coach" },
  { name: "IT-Coaching Coach", focus: "IT coaching & enablement", seat: "coach" },
] as const;

const CONSULTANT_STATIONS = ["Current process", "People & systems", "Pain points", "Target state", "Success metrics"];
const COACH_STATIONS = ["Affected roles", "Mood & resistance", "Champions", "Skills & training", "Rollout"];

const BLOCKS = [
  { name: "KPI overview", tag: "agxp-kpi" },
  { name: "Today vs target", tag: "agxp-gap" },
  { name: "Roadmap", tag: "agxp-roadmap" },
  { name: "Process flow", tag: "agxp-flow" },
  { name: "Risks", tag: "agxp-risks" },
  { name: "Stakeholders", tag: "agxp-stakeholders" },
];

const LIST = [
  {
    title: "Two agents, one screen",
    text: "Consultant and Coach work side by side on the same project. One plans the work, the other plans the people.",
  },
  {
    title: "One question at a time",
    text: "Never a list of questions. Two to four follow-ups per station, until it actually understands.",
  },
  {
    title: "Numbers, not adjectives",
    text: "It keeps asking until you give it a number or a concrete example.",
  },
  {
    title: "Drawn, not written",
    text: "Every document section leads with a graphic filled from your answers. Bullets underneath, no paragraphs.",
  },
  {
    title: "Rebuilt on every change",
    text: "Ask for a change and the whole document is regenerated — never a patched section.",
  },
  {
    title: "Memory across projects",
    text: "Lessons from your last project carry into the next. Scoped to your account, never shared with other users.",
  },
];

export function Features() {
  return (
    <Section
      id="features"
      kicker="Features"
      path="/features"
      title="Built for complex decisions."
      lede="From the first description of your problem to a document you can take into a budget decision — structured in one place."
    >
      <div className="grid-3">
        <Panel label="AGENT_PROFILES" note="Pick who sits in each seat. Same interview, different lens.">
          <table className="table">
            <thead>
              <tr>
                <th>Profile</th>
                <th>Seat</th>
              </tr>
            </thead>
            <tbody>
              {PROFILES.map(p => (
                <tr key={p.name}>
                  <td>
                    <b>{p.name}</b>
                    <span>{p.focus}</span>
                  </td>
                  <td>
                    <Tag tone={p.seat === "consultant" ? "blue" : "violet"}>{p.seat}</Tag>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Panel>

        <Panel label="INTERVIEW_STATIONS" note="Eight stations for the Consultant, six for the Coach.">
          <div className="cols-2">
            <div>
              <p className="mini-head">
                Consultant <Tag tone="blue">8</Tag>
              </p>
              <ul className="list-plain">
                {CONSULTANT_STATIONS.map(s => (
                  <li key={s}>{s}</li>
                ))}
                <li className="muted">+ 3 more</li>
              </ul>
            </div>
            <div>
              <p className="mini-head">
                Coach <Tag tone="violet">6</Tag>
              </p>
              <ul className="list-plain">
                {COACH_STATIONS.map(s => (
                  <li key={s}>{s}</li>
                ))}
                <li className="muted">+ 1 more</li>
              </ul>
            </div>
          </div>
        </Panel>

        <Panel label="DOCUMENT_OUTPUT" note="Two documents: a transformation concept and a change plan.">
          <ul className="blocks">
            {BLOCKS.map(b => (
              <li key={b.tag}>
                <b>{b.name}</b>
                <Tag tone="green">{b.tag}</Tag>
              </li>
            ))}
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
