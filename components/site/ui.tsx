/**
 * The few building blocks every section uses: a section frame with its
 * "Name /path" kicker, a bordered panel with a bracketed mono label, and the
 * small coloured status tags. Kept deliberately plain — all the character
 * comes from the grid, the type and the three tag colours.
 */

export function Section({
  id,
  kicker,
  path,
  title,
  lede,
  children,
}: {
  id: string;
  kicker: string;
  path: string;
  title: React.ReactNode;
  lede?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="section">
      <div className="shell">
        <header className="sec-head">
          <p className="kicker">
            {kicker} <span>{path}</span>
          </p>
          <h2 className="h2">{title}</h2>
          {lede && <p className="lede">{lede}</p>}
        </header>
        {children}
      </div>
    </section>
  );
}

export function Panel({
  label,
  note,
  className = "",
  children,
}: {
  label: string;
  note?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={`panel ${className}`.trim()}>
      <p className="panel-label">[{label}]</p>
      {note && <p className="panel-note">{note}</p>}
      {children}
    </div>
  );
}

export type TagTone = "blue" | "amber" | "green" | "violet" | "plain";

export function Tag({ tone = "plain", children }: { tone?: TagTone; children: React.ReactNode }) {
  return <span className={`tag tag-${tone}`}>{children}</span>;
}
