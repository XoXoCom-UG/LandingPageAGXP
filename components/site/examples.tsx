import { Section, Tag } from "@/components/site/ui";

/**
 * The app's own sample prompts (agxp-frontend lib/success-examples.ts), with the
 * consultant each one leads to and its first methods from the catalog.
 * Illustrative, not customer stories — the section says so.
 */
const EXAMPLES = [
  {
    title: "An AI assistant for the sales team",
    prompt:
      "I lead a sales team of 15 people. Today we write every offer by hand. We want an AI tool that writes them, so each sale costs less. A pilot should run by March.",
    consultant: "Digital Transformation Manager",
    methods: ["Capability Maturity", "Use-Case Prioritization", "Roadmap"],
    result: "A pilot with three salespeople in six weeks, then the whole team.",
  },
  {
    title: "Less bread thrown away",
    prompt:
      "We run 12 bakeries with 80 employees, and today we throw away too much bread. We want AI to predict how much each shop should bake every day, live within three months.",
    consultant: "Data Scientist",
    methods: ["Problem Framing", "Data Readiness", "Model Options"],
    result: "A forecast per shop, tested in two shops before all twelve.",
  },
  {
    title: "A first app, built lean",
    prompt:
      "We are two founders without a developer. Today tradespeople get booked by phone. We want an app for it with a budget of 30,000 euros, and the first version live in three months.",
    consultant: "Startup CTO",
    methods: ["Lean Canvas", "MVP Core Loop", "Lean Tech Stack"],
    result: "One core loop built first, everything else after the first real users.",
  },
  {
    title: "A CRM instead of Excel",
    prompt:
      "Our company of 40 people still keeps its customers in Excel lists. We want to replace them with a CRM by the end of the year. Sales, service and finance each need something different from it.",
    consultant: "Business Analyst",
    methods: ["As-Is / To-Be", "Gap Analysis + Action Plan", "Requirements (User Stories + MoSCoW)"],
    result: "Requirements ranked Must, Should and Could, agreed with every team.",
  },
];

export function Examples() {
  return (
    <Section
      id="examples"
      kicker="Examples"
      path="/examples"
      title="What a first prompt leads to."
      lede="Four sample prompts from the app. Each one is a few sentences — the consultant and the methods follow from it."
    >
      <div className="examples">
        {EXAMPLES.map(e => (
          <article key={e.title} className="example">
            <h3>{e.title}</h3>
            <blockquote>&bdquo;{e.prompt}&ldquo;</blockquote>
            <dl className="example-meta">
              <div>
                <dt>Consultant</dt>
                <dd>
                  <Tag tone="blue">{e.consultant}</Tag>
                </dd>
              </div>
              <div>
                <dt>First methods</dt>
                <dd>{e.methods.join(" · ")}</dd>
              </div>
            </dl>
            <p className="example-result">
              <span>Where it lands</span>
              {e.result}
            </p>
          </article>
        ))}
      </div>
      <p className="stage-caption">Illustrative examples, not customer stories.</p>
    </Section>
  );
}
