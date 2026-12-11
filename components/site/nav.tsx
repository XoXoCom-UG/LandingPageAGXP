import { Logo } from "@/components/brand/logo";
import { BETA_REQUEST } from "@/lib/links";

const LINKS = [
  { href: "#features", label: "Features" },
  { href: "#how", label: "How it works" },
  { href: "#examples", label: "Examples" },
  { href: "#data", label: "Your Data" },
  { href: "#access", label: "Access" },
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
        <a href={BETA_REQUEST} className="btn btn-ghost btn-sm">
          Request a beta key
        </a>
      </div>
    </header>
  );
}
