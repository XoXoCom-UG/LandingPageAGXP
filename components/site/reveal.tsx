"use client";

import { useEffect } from "react";

/**
 * Scroll reveal, the page's only motion. Blocks fade and rise into place once,
 * the first time they come into view; blocks that arrive together are
 * staggered, so a row of cards lands one after the other.
 *
 * No markup carries animation attributes: the blocks are picked by the
 * selector below (mirrored in app/globals.css). A tiny inline script in the
 * <head> (revealBoot, lib/reveal-boot.ts) sets the `reveal` class before first paint, so nothing
 * flashes; it skips itself under prefers-reduced-motion, and if this component
 * has not started within 2.5 s it gives up and shows everything — a page that
 * stays blank because a script failed would be worse than no motion.
 */

const SELECTOR = [
  ".hero-inner > *",
  ".sec-head",
  ".gen > *",
  ".gen-trust > li",
  ".cards-3 > *",
  ".window",
  ".legend > li",
  ".stats > li",
  ".steps > li",
  ".compare",
  ".sov > *",
  ".ent > *",
  ".phases > li",
  ".closing-inner > *",
].join(", ");

const STAGGER_MS = 80;
const MAX_STAGGER_MS = 480;

export function Reveal() {
  useEffect(() => {
    const root = document.documentElement;
    // revealBoot (app/layout.tsx) already decided before first paint.
    if (!root.classList.contains("reveal")) return;
    root.classList.add("reveal-ready");

    const els = Array.from(document.querySelectorAll<HTMLElement>(SELECTOR));

    const io = new IntersectionObserver(
      entries => {
        const entering = entries
          .filter(e => e.isIntersecting)
          .map(e => e.target as HTMLElement)
          // top-to-bottom, then left-to-right, so the stagger reads naturally
          .sort((a, b) => {
            const ra = a.getBoundingClientRect();
            const rb = b.getBoundingClientRect();
            return Math.abs(ra.top - rb.top) > 8 ? ra.top - rb.top : ra.left - rb.left;
          });

        entering.forEach((el, i) => {
          el.style.setProperty("--reveal-delay", `${Math.min(i * STAGGER_MS, MAX_STAGGER_MS)}ms`);
          el.classList.add("is-in");
          io.unobserve(el);
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
    );

    // What is already on screen at load lands right away, without waiting for
    // the observer's first callback (which a background tab may never get).
    const vh = window.innerHeight;
    let i = 0;
    for (const el of els) {
      const r = el.getBoundingClientRect();
      if (r.top < vh * 0.92 && r.bottom > 0) {
        el.style.setProperty("--reveal-delay", `${Math.min(i++ * STAGGER_MS, MAX_STAGGER_MS)}ms`);
        el.classList.add("is-in");
      } else {
        io.observe(el);
      }
    }
    return () => io.disconnect();
  }, []);

  return null;
}
