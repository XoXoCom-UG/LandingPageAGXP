import { Nav } from "@/components/site/nav";
import { Hero } from "@/components/site/hero";
import { Features } from "@/components/site/features";
import { Method } from "@/components/site/method";
import { Consultant } from "@/components/site/consultant";
import { Proof } from "@/components/site/proof";
import { Compare } from "@/components/site/compare";
import { Closing } from "@/components/site/closing";
import { Sovereignty } from "@/components/site/sovereignty";
import { Enterprise } from "@/components/site/enterprise";
import { Footer } from "@/components/site/footer";

/**
 * One static page in the sections of the strategy board (Agentix 6.12.):
 * Features, Our Method, Sovereignty, Enterprise — after a section on the
 * consultant AgentiX generates for each project. No
 * WebGL, no scroll effects, no entrance animations — the product panels carry
 * the page.
 */
export default function Page() {
  return (
    <>
      <Nav />
      <main id="top">
        <Hero />
        <Proof />
        <Consultant />
        <Features />
        <Method />
        <Compare />
        <Sovereignty />
        <Enterprise />
        <Closing />
      </main>
      <Footer />
    </>
  );
}
