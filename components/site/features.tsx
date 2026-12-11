import { Section, Tag } from "@/components/site/ui";
import { IconDoc, IconGlobe, IconLayers, IconPhone, IconUser } from "@/components/site/icons";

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

/** A slice of the nine expertise profiles (agxp-frontend lib/agent-types.ts). */
const DIRECTORY = [
  { name: "Strategy Consultant", focus: "Strategy & AI transformation", tag: "Strategy", tone: "violet" },
  { name: "Business Analyst", focus: "Requirements & processes", tag: "Business", tone: "amber" },
  { name: "Solution Architect", focus: "Systems & integration", tag: "IT", tone: "blue" },
  { name: "Data Scientist", focus: "Data & machine learning", tag: "AI", tone: "green" },
  { name: "Change Manager", focus: "Change & adoption", tag: "People", tone: "violet" },
] as const;

const DOMAINS = [
  { tab: "IT projects", example: "Replace the Excel lists with a CRM", who: "Business Analyst" },
  { tab: "AI integration", example: "Forecast how much bread each shop bakes", who: "Data Scientist" },
  { tab: "Business", example: "Plan a lean first product on a fixed budget", who: "Startup CTO" },
];

/** What the document view in the app offers (components/layout/deliverable-view.tsx). */
const EXPORTS = [
  { name: "Word", ext: ".docx" },
  { name: "Markdown", ext: ".md" },
  { name: "Print / PDF", ext: "print" },
  { name: "Copy", ext: "text" },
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
      title="Built for complex decisions."
      lede="From the first description of your problem to a blueprint you can act on — in one platform."
    >
      <div className="cards-3">
        <div className="card">
          <h3 className="card-title">Consultant directory</h3>
          <p className="card-note">Nine expertise profiles. The right one is assigned to your project.</p>
          <ul className="directory">
            {DIRECTORY.map(d => (
              <li key={d.name}>
                <span className="avatar">{d.name.split(" ").map(w => w[0]).join("").slice(0, 2)}</span>
                <span className="dir-text">
                  <b>{d.name}</b>
                  <span>{d.focus}</span>
                </span>
                <Tag tone={d.tone}>{d.tag}</Tag>
              </li>
            ))}
          </ul>
          <p className="card-foot">+ 4 more profiles</p>
        </div>

        <div className="card">
          <h3 className="card-title">Domain flexibility</h3>
          <p className="card-note">IT, AI or business — the same platform for each.</p>
          <div className="domain-tabs" aria-hidden="true">
            {DOMAINS.map((d, i) => (
              <span key={d.tab} className={i === 0 ? "is-on" : undefined}>{d.tab}</span>
            ))}
          </div>
          <ul className="domains">
            {DOMAINS.map(d => (
              <li key={d.tab}>
                <span className="domain-label">{d.tab}</span>
                <b>{d.example}</b>
                <span className="domain-who">→ {d.who}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="card">
          <h3 className="card-title">Export</h3>
          <p className="card-note">Take the blueprint into your own tools.</p>
          <ul className="exports">
            {EXPORTS.map(e => (
              <li key={e.name}>
                <IconDoc size={22} />
                <b>{e.name}</b>
                <Tag tone="green">{e.ext}</Tag>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <p className="subhead">Inside the workspace</p>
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
