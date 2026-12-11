import { Section, Tag } from "@/components/site/ui";
import { IconArrow } from "@/components/site/icons";

/**
 * The app's own sample prompts (agxp-frontend lib/success-examples.ts), as
 * prompt → consultant → result. Illustrative, not customer stories — the
 * section says so.
 */
const EXAMPLES = [
  {
    title: "AI for the sales team",
    prompt: "15 salespeople write every offer by hand. We want an AI tool that writes them.",
    consultant: "Digital Transformation Manager",
    methods: ["Use-Case Prioritization", "Roadmap"],
    result: "Pilot with 3 salespeople in 6 weeks",
  },
  {
    title: "Less bread thrown away",
    prompt: "12 bakeries throw away too much bread. AI should predict how much to bake.",
    consultant: "Data Scientist",
    methods: ["Data Readiness", "Model Options"],
    result: "Forecast per shop, tested in 2 first",
  },
  {
    title: "A first app, built lean",
    prompt: "Two founders, no developer, 30,000 euros. Tradespeople booked by app, live in 3 months.",
    consultant: "Startup CTO",
    methods: ["MVP Core Loop", "Lean Tech Stack"],
    result: "One core loop first, the rest later",
  },
  {
    title: "A CRM instead of Excel",
    prompt: "40 people keep customers in Excel. Sales, service and finance each need a CRM.",
    consultant: "Business Analyst",
    methods: ["As-Is / To-Be", "MoSCoW"],
    result: "Must / Should / Could, agreed by all",
  },
];

export function Examples() {
  return (
    <Section
      id="examples"
      kicker="Examples"
      path="/examples"
      title="What a first prompt leads to."
    >
      <div className="examples">
        {EXAMPLES.map(e => (
          <article key={e.title} className="example">
            <h3>{e.title}</h3>
            <p className="msg msg-user example-prompt">{e.prompt}</p>
            <div className="example-plan">
              <Tag tone="blue">{e.consultant}</Tag>
              {e.methods.map(m => (
                <span key={m} className="chip">{m}</span>
              ))}
            </div>
            <p className="example-result">
              <IconArrow size={16} />
              {e.result}
            </p>
          </article>
        ))}
      </div>
      <p className="stage-caption">Shortened sample prompts from the app. Illustrative, not customer stories.</p>
    </Section>
  );
}
