import { Nav } from "@/components/site/nav";
import { Hero } from "@/components/site/hero";
import { Features } from "@/components/site/features";
import { Method } from "@/components/site/method";
import { Examples } from "@/components/site/examples";
import { Sovereignty } from "@/components/site/sovereignty";
import { Enterprise } from "@/components/site/enterprise";
import { Footer } from "@/components/site/footer";

/**
 * One static page in the sections of the strategy board (Agentix 6.12.):
 * Features, Our Method, Sovereignty, Enterprise — plus the app's examples. No
 * WebGL, no scroll effects, no entrance animations — the product panels carry
 * the page.
 */
export default function Page() {
  return (
    <>
      <Nav />
      <main id="top">
        <Hero />
        <Features />
        <Method />
        <Examples />
        <Sovereignty />
        <Enterprise />
      </main>
      <Footer />
    </>
  );
}
