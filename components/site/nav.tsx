import { Logo } from "@/components/brand/logo";
import { DEMO_REQUEST } from "@/lib/links";

const LINKS = [
  { href: "#features", label: "Features" },
  { href: "#method", label: "Our Method" },
  { href: "#sovereignty", label: "Sovereignty" },
  { href: "#enterprise", label: "Enterprise" },
];

export function Nav() {
  return (
    <header className="nav">
      <div className="shell nav-row">
        <a href="#top" className="nav-logo" aria-label="AgentiX Projects, back to top">
          <Logo size={24} />
        </a>
        <nav className="nav-links" aria-label="Sections">
          {LINKS.map(l => (
            <a key={l.href} href={l.href}>
              {l.label}
            </a>
          ))}
        </nav>
        <a href={DEMO_REQUEST} className="btn btn-ghost btn-sm">
          Request a demo
        </a>
      </div>
    </header>
  );
}
