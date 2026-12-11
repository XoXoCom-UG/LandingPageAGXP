import { Section, Tag } from "@/components/site/ui";
import { IconDoc, IconGlobe, IconLayers, IconPhone, IconUser } from "@/components/site/icons";

/**
 * Features, shown rather than described: one picture of the workspace as the
 * app lays it out since the Start workflow refactor (agxp-frontend,
 * 2026-12-10/11) — the chat with the consultant on the left, the Consulting
 * Methods document on the right, each method with its coverage, Refine and
 * Write again, open points on a grey row, and the Assistant explaining a
 * selected term. The numbers in the document are an illustrative example
 * (built on the app's sales-team sample prompt), not data from a customer.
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
  { tab: "AI integration", example: "Let generative AI draft sales quotes", who: "Digital Transformation Manager" },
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
          <span className="window-title">AgentiX · Generative AI for sales quotes</span>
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
                15 salespeople, every quote by hand. How many quotes does the team write a week, and how
                long does one take?
              </p>
              <p className="msg msg-user">Around 120. About 45 minutes each — most are repeat orders.</p>
              <p className="msg msg-agent">
                That is ≈ 90 hours a week — more than two full-time roles. Repeat orders are the safest
                start, so I ranked them first. Which system holds your prices?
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
                <b>Capability Maturity</b>
                <span className="cov">
                  <span className="cov-bar"><span style={{ width: "75%" }} /></span>75%
                </span>
                <Pin n={3} />
                <span className="doc-actions"><span>Refine</span><span>Write again</span></span>
              </div>
              <div className="kpis">
                <div><b>120</b><span>quotes / week</span></div>
                <div><b>≈ 90 h</b><span>writing / week</span></div>
                <div><b>&gt; 2 FTE</b><span>bound in quoting</span></div>
              </div>
            </div>

            <div className="doc-block">
              <div className="doc-title">
                <b>Use-Case Prioritization</b>
                <span className="cov">
                  <span className="cov-bar"><span style={{ width: "60%" }} /></span>60%
                </span>
                <span className="doc-actions"><span>Refine</span><span>Write again</span></span>
              </div>
              <div className="bars">
                <div><span>Repeat orders</span><i style={{ width: "90%" }} /></div>
                <div><span>New customers</span><i style={{ width: "55%" }} /></div>
                <div><span>Price proposals</span><i style={{ width: "28%" }} /></div>
              </div>
              <p className="open-row">Open: which system holds prices and customer data</p>
            </div>

            <div className="doc-block">
              <div className="doc-title">
                <b>Risk Register</b>
                <span className="cov">
                  <span className="cov-bar"><span style={{ width: "70%" }} /></span>70%
                </span>
                <span className="doc-actions"><span>Refine</span><span>Write again</span></span>
              </div>
              <div className="options">
                <div><span>Wrong price in a draft</span><Tag tone="amber">high</Tag></div>
                <div className="has-pop">
                  <span><mark>Human-in-the-loop</mark> approval</span><Tag tone="green">mitigation</Tag>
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
