import { Panel, Section } from "@/components/site/ui";

/**
 * The data section says only what is true today. Anything stronger — hosting
 * region, retention periods, certifications — belongs here once it is
 * contractually in place, not before: in Germany an overstated privacy claim is
 * misleading advertising (§ 5 UWG).
 */
const PILLARS = [
  {
    label: "No ad tracking",
    text: "Your project data is used to run your project. Nothing is passed to advertisers.",
  },
  {
    label: "Memory stays in your account",
    text: "What an agent learns stays in your account. One user’s projects never teach another user’s agent.",
  },
  {
    label: "Your decisions",
    text: "The agents ask questions and structure answers. The call on budget, tools and people stays with you.",
  },
  {
    label: "A result you keep",
    text: "The concept and the change plan are documents you keep and take into your own processes.",
  },
];

const PAGE_FACTS = [
  { k: "Cookies", v: "none" },
  { k: "Analytics", v: "none" },
  { k: "Fonts", v: "self-hosted" },
  { k: "Forms", v: "none — email only" },
];

export function Data() {
  return (
    <Section
      id="data"
      kicker="Your Data"
      path="/data"
      title={
        <>
          Your project.
          <br />
          Your data.
        </>
      }
      lede="Built for companies that think twice before they type a business problem into an AI."
    >
      <div className="split">
        <Panel label="Principles">
          <div className="pillars">
            {PILLARS.map(p => (
              <div key={p.label} className="pillar">
                <p className="pillar-label">{p.label}</p>
                <p>{p.text}</p>
              </div>
            ))}
          </div>
        </Panel>

        <Panel label="This website">
          <dl className="facts">
            {PAGE_FACTS.map(f => (
              <div key={f.k}>
                <dt>{f.k}</dt>
                <dd>{f.v}</dd>
              </div>
            ))}
          </dl>
          <a href="/datenschutz" className="btn btn-ghost btn-sm btn-block">
            Read the privacy policy
          </a>
        </Panel>
      </div>
    </Section>
  );
}
