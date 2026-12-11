import { Section, Tag } from "@/components/site/ui";

/**
 * The Start workflow (agxp-frontend, 2026-12-11) in four pictures, one short
 * line each. Only the first step is the user's.
 */
export function Method() {
  return (
    <Section
      id="method"
      kicker="Our Method"
      path="/method"
      title="Not a prompt. A methodology."
      lede="How AgentiX turns an unstructured problem into a plan you can act on. Only the first step is yours."
    >
      <ol className="steps">
        <Step n={1} title="Context intake" line="Your challenge, in your own words.">
          <div className="mini-pad">
            <span>We throw away too much bread<i className="caret" /></span>
            <b>Run</b>
          </div>
        </Step>

        <Step n={2} title="Consultant routing" line="The right expert and methods, assigned.">
          <div className="mini-plan">
            <Tag tone="blue">Data Scientist</Tag>
            <ol>
              <li><span>1</span>Problem Framing</li>
              <li><span>2</span>Data Readiness</li>
              <li><span>3</span>Model Options</li>
            </ol>
          </div>
        </Step>

        <Step n={3} title="Blueprint generation" line="Every method drafted from your prompt.">
          <div className="mini-doc">
            {[80, 55, 70].map((w, i) => (
              <div key={i}>
                <i className="line" style={{ width: `${40 + i * 12}%` }} />
                <span className="cov-bar"><span style={{ width: `${w}%` }} /></span>
              </div>
            ))}
          </div>
        </Step>

        <Step n={4} title="Structured questions" line="It asks what is missing. The blueprint follows.">
          <div className="mini-refine">
            <p className="msg msg-agent">How many loaves does one shop throw away a day?</p>
            <p className="msg msg-user">About 40.</p>
          </div>
        </Step>
      </ol>
    </Section>
  );
}

function Step({ n, title, line, children }: { n: number; title: string; line: string; children: React.ReactNode }) {
  return (
    <li className="step">
      <div className="step-visual" aria-hidden="true">{children}</div>
      <span className="step-num">{String(n).padStart(2, "0")}</span>
      <h3>{title}</h3>
      <p>{line}</p>
    </li>
  );
}
