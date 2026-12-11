import { BETA_REQUEST, DEMO_REQUEST } from "@/lib/links";

/** The last screen: one line and the two doors, so the page never ends on a footer. */
export function Closing() {
  return (
    <section className="closing">
      <div className="closing-glow" aria-hidden="true" />
      <div className="shell closing-inner">
        <h2 className="h1">Bring your next project.</h2>
        <p className="hero-sub">One description is enough to start. AgentiX does the rest.</p>
        <div className="hero-cta">
          <a href={DEMO_REQUEST} className="btn btn-primary">
            Request a demo
          </a>
          <a href={BETA_REQUEST} className="btn btn-ghost">
            Request a beta key
          </a>
        </div>
      </div>
    </section>
  );
}
