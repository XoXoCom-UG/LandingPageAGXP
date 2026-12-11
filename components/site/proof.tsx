/* eslint-disable @next/next/no-img-element */
import { LOGOS, TESTIMONIALS } from "@/lib/proof";

/**
 * Logos and quotes from real beta users (lib/proof.ts). Renders nothing until
 * that file has real, consented entries — never placeholder people.
 */
export function Proof() {
  if (!TESTIMONIALS.length && !LOGOS.length) return null;

  return (
    <section className="proof" aria-label="What beta users say">
      <div className="shell">
        {LOGOS.length > 0 && (
          <ul className="logos">
            {LOGOS.map(l => (
              <li key={l.name}>
                <img src={l.src} alt={l.name} height={28} />
              </li>
            ))}
          </ul>
        )}
        {TESTIMONIALS.length > 0 && (
          <ul className="quotes">
            {TESTIMONIALS.map(t => (
              <li key={t.name}>
                <blockquote>&bdquo;{t.quote}&ldquo;</blockquote>
                <p>
                  <b>{t.name}</b> · {t.role}, {t.company}
                </p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
