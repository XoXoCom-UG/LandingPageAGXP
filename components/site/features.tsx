import { Section, Tag } from "@/components/site/ui";
import { IconGlobe, IconLayers, IconPhone, IconUser } from "@/components/site/icons";

/**
 * Features, shown rather than described: one picture of the workspace as the
 * app lays it out since the Start workflow refactor (agxp-frontend,
 * 2026-12-10/11) — the chat with the consultant on the left, the Consulting
 * Methods document on the right, each method with its coverage, Refine and
 * Write again, open points on a grey row, and the Assistant explaining a
 * selected term. The numbers in the document are an illustrative example
 * (the app's bakery sample prompt), not data from a customer.
 */
const STATS = [
  { icon: <IconLayers size={18} />, big: "86", small: "consulting methods" },
  { icon: <IconUser size={18} />, big: "9", small: "expertise profiles" },
  { icon: <IconGlobe size={18} />, big: "DE · EN", small: "in both languages" },
  { icon: <IconPhone size={18} />, big: "Web · App", small: "on iPhone and Android, too" },
];

const LEGEND = [
  "Your consultant asks, you answer",
  "Every method written for you",
  "Coverage per method, at a glance",
  "Select any term, the Assistant explains it",
];

export function Features() {
  return (
    <Section
      id="features"
      kicker="Features"
      path="/features"
      title="It does the work for you."
      lede="You bring the problem. AgentiX brings the consultant, the plan and the document."
    >
      <div className="window" role="img" aria-label="The AgentiX workspace: chat with the consultant on the left, the Consulting Methods document on the right">
        <div className="window-bar" aria-hidden="true">
          <span className="window-dots"><i /><i /><i /></span>
          <span className="window-title">AgentiX · Less bread thrown away</span>
        </div>

        <div className="ws" aria-hidden="true">
          {/* chat */}
          <div className="ws-chat">
            <div className="ws-tabs">
              <span className="is-on">Consultant</span>
              <span>Assistant</span>
              <span>Methods</span>
              <Pin n={1} />
            </div>
            <div className="msgs">
              <p className="msg msg-agent">
                Twelve shops, too much bread left over. How many loaves does one shop throw away on a
                normal day?
              </p>
              <p className="msg msg-user">About 40 per shop. More on Mondays.</p>
              <p className="msg msg-agent">
                Got it — Problem Framing is updated. Do you record daily sales per shop?
              </p>
            </div>
            <div className="ws-input">Answer your consultant…</div>
          </div>

          {/* document */}
          <div className="ws-doc">
            <div className="doc-head">
              <span>Consulting Methods</span>
              <Pin n={2} />
            </div>

            <div className="doc-block">
              <div className="doc-title">
                <b>Problem Framing</b>
                <span className="cov">
                  <span className="cov-bar"><span style={{ width: "80%" }} /></span>80%
                </span>
                <Pin n={3} />
                <span className="doc-actions"><span>Refine</span><span>Write again</span></span>
              </div>
              <div className="kpis">
                <div><b>12</b><span>shops</span></div>
                <div><b>≈ 480</b><span>loaves thrown away / day</span></div>
                <div><b>3 mo.</b><span>to go live</span></div>
              </div>
            </div>

            <div className="doc-block">
              <div className="doc-title">
                <b>Data Readiness</b>
                <span className="cov">
                  <span className="cov-bar"><span style={{ width: "55%" }} /></span>55%
                </span>
                <span className="doc-actions"><span>Refine</span><span>Write again</span></span>
              </div>
              <div className="bars">
                <div><span>Sales per shop</span><i style={{ width: "82%" }} /></div>
                <div><span>Weather</span><i style={{ width: "45%" }} /></div>
                <div><span>Local events</span><i style={{ width: "28%" }} /></div>
              </div>
              <p className="open-row">Open: since when daily sales are recorded</p>
            </div>

            <div className="doc-block">
              <div className="doc-title">
                <b>Model Options</b>
                <span className="cov">
                  <span className="cov-bar"><span style={{ width: "70%" }} /></span>70%
                </span>
                <span className="doc-actions"><span>Refine</span><span>Write again</span></span>
              </div>
              <div className="options">
                <div><span>Moving average</span><Tag tone="plain">simple</Tag></div>
                <div className="has-pop">
                  <span><mark>Gradient boosting</mark></span><Tag tone="green">best fit</Tag>
                  <span className="pop">
                    <Pin n={4} />
                    <b>Explain</b>
                    <span>Ask Assistant</span>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <ol className="legend">
        {LEGEND.map((l, i) => (
          <li key={l}>
            <Pin n={i + 1} />
            {l}
          </li>
        ))}
      </ol>

      <ul className="stats">
        {STATS.map(s => (
          <li key={s.small}>
            <span className="stat-icon">{s.icon}</span>
            <b>{s.big}</b>
            <span>{s.small}</span>
          </li>
        ))}
      </ul>
    </Section>
  );
}

function Pin({ n }: { n: number }) {
  return <span className="pin">{n}</span>;
}
