import { Logo } from "@/components/brand/logo";
import { BETA_REQUEST, LEGAL_LINKS } from "@/lib/links";

/**
 * Impressum and Datenschutz are linked from every page (§ 5 DDG): the app is
 * not public during the closed beta, so this site has to carry them.
 */
export function Footer() {
  return (
    <footer className="footer">
      <div className="shell footer-row">
        <div className="footer-brand">
          <Logo size={22} />
          <p>Describe your project. AgentiX does the consulting.</p>
        </div>
        <nav className="footer-links" aria-label="Footer">
          <a href="#features">Features</a>
          <a href="#how">How it works</a>
          <a href="#examples">Examples</a>
          <a href="#data">Your Data</a>
          <a href={BETA_REQUEST}>Request a beta key</a>
          {LEGAL_LINKS.map(l => (
            <a key={l.href} href={l.href}>
              {l.label}
            </a>
          ))}
        </nav>
      </div>
      <div className="shell footer-base">
        <span>© {new Date().getFullYear()} AgentiX Projects</span>
        <span>AgXP</span>
      </div>
    </footer>
  );
}
