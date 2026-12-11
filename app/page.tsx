import { Nav } from "@/components/site/nav";
import { Hero } from "@/components/site/hero";
import { Features } from "@/components/site/features";
import { Method } from "@/components/site/method";
import { Examples } from "@/components/site/examples";
import { Data } from "@/components/site/data";
import { Access } from "@/components/site/access";
import { Footer } from "@/components/site/footer";

/**
 * One static page, read top to bottom: what it is, what it does, how it works,
 * what a first prompt leads to, what happens to your data, how to get in. No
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
        <Data />
        <Access />
      </main>
      <Footer />
    </>
  );
}
