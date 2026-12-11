import { Section } from "@/components/site/ui";
import { IconCompass, IconFlag, IconLock, IconShield } from "@/components/site/icons";

/**
 * Only what is true today. Anything stronger — hosting region, retention
 * periods, certifications — belongs here once it is contractually in place:
 * in Germany an overstated privacy claim is misleading advertising (§ 5 UWG).
 */
const PILLARS = [
  { icon: <IconShield />, title: "No ad tracking", line: "Nothing is passed to advertisers." },
  { icon: <IconLock />, title: "Private to your account", line: "Other users never see your projects." },
  { icon: <IconFlag />, title: "No invented facts", line: "Unresearched parts are marked preliminary." },
  { icon: <IconCompass />, title: "Your decisions", line: "AgentiX plans. You decide." },
];

const PAGE_FACTS = [
  { k: "Cookies", v: "0" },
  { k: "Trackers", v: "0" },
  { k: "Forms", v: "0" },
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
    >
      <ul className="pillars">
        {PILLARS.map(p => (
          <li key={p.title} className="pillar">
            <span className="pillar-icon">{p.icon}</span>
            <h3>{p.title}</h3>
            <p>{p.line}</p>
          </li>
        ))}
      </ul>

      <div className="page-facts">
        <span className="page-facts-label">This website</span>
        {PAGE_FACTS.map(f => (
          <span key={f.k} className="page-fact">
            <b>{f.v}</b> {f.k}
          </span>
        ))}
        <a href="/datenschutz" className="page-facts-link">Privacy policy</a>
      </div>
    </Section>
  );
}
