import { Section } from "@/components/site/ui";

const STEPS = [
  {
    title: "Context intake",
    text: "You describe the challenge in your own words — the process, the people, what is not working.",
    out: "Project context",
  },
  {
    title: "Profile choice",
    text: "You choose who sits in the Consultant and the Coach seat. The profile sets the lens, not the process.",
    out: "Your agent pair",
  },
  {
    title: "Structured interview",
    text: "Station by station, one question at a time, with follow-ups until there is a number or an example.",
    out: "Structured answers",
  },
  {
    title: "Document generation",
    text: "Goals, KPIs, named tools, a roadmap with owners and dates — the concept and the change plan, built from your answers.",
    out: "Concept + change plan",
  },
];

export function Method() {
  return (
    <Section
      id="method"
      kicker="Our Method"
      path="/method"
      title="Not a prompt. A method."
      lede="How AgentiX turns an unstructured business problem into a plan your team can act on. The agents ask the questions — the decisions stay yours."
    >
      <ol className="steps">
        {STEPS.map((s, i) => (
          <li key={s.title} className="step">
            <span className="step-num">{String(i + 1).padStart(2, "0")} /</span>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
            <span className="step-out">
              <span>Result</span> {s.out}
            </span>
          </li>
        ))}
      </ol>
    </Section>
  );
}
