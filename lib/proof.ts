/**
 * Social proof — quotes and customer logos for the landing page.
 *
 * EMPTY ON PURPOSE. The section that shows these (components/site/proof.tsx)
 * renders nothing while both lists are empty. Only add:
 *   - real quotes from real beta users, with their written consent to be named
 *     (name, role and company exactly as they approved them);
 *   - logos of companies that agreed to be shown.
 * An invented or embellished testimonial is misleading advertising (§ 5 UWG)
 * and fake reviews are banned outright (UWG Anhang Nr. 23c).
 */

export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  company: string;
}

export interface CustomerLogo {
  name: string;
  /** Path under /public, e.g. "/logos/acme.svg". */
  src: string;
}

export const TESTIMONIALS: Testimonial[] = [];

export const LOGOS: CustomerLogo[] = [];
