import { Section } from "@/components/site/ui";

/** The Start workflow as the app runs it (agxp-frontend, 2026-12-11). */
const STEPS = [
  {
    title: "Describe",
    text: "Write your challenge in the Prompt Pad — or start from the Prompt Library, a sample prompt or a few quick questions.",
    out: "Your project context",
  },
  {
    title: "Plan",
    text: "AgentiX reads what you wrote, chooses the consultant and picks the methods that fit your project. You don’t choose anything.",
    out: "Your consulting plan",
  },
  {
    title: "Write",
    text: "Every method is drafted from your prompt, section by section. Each one shows how much it already covers and what is missing.",
    out: "Your Consulting Methods document",
  },
  {
    title: "Refine",
    text: "Answer your consultant’s questions, or refine or rewrite any method. The document is updated from your answers.",
    out: "A plan you can act on",
  },
];

export function Method() {
  return (
    <Section
      id="how"
      kicker="How it works"
      path="/how-it-works"
      title="From one prompt to a finished plan."
      lede="Four steps, and only the first one is yours. The decisions on budget, tools and people still are."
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
