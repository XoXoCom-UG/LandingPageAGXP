/**
 * Runs in <head> before first paint (app/layout.tsx), so the blocks that
 * reveal on scroll are hidden before they are ever drawn. Skips itself under
 * prefers-reduced-motion; if the Reveal component (components/site/reveal.tsx)
 * has not started within 2.5 s, it shows everything again.
 *
 * Kept out of reveal.tsx on purpose: that file is "use client", and a plain
 * string exported from a client module does not reach a server component as text.
 */
export const revealBoot = `(function(){try{var d=document.documentElement;if(matchMedia("(prefers-reduced-motion: reduce)").matches||!("IntersectionObserver" in window))return;d.classList.add("reveal");setTimeout(function(){if(!d.classList.contains("reveal-ready"))d.classList.remove("reveal")},2500)}catch(e){}})();`;
