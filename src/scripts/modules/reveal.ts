/**
 * <section data-module="reveal"> ... <div data-reveal> ... </div> ... </section>
 * Items with [data-reveal] fade up when they scroll into view. Their hidden start state is
 * in motion.css. Use `gsap.to`, never `gsap.from`, and never clearProps (see motion.css).
 */
import { gsap, ScrollTrigger } from "@/scripts/core/gsap";
import { DUR, EASE } from "@/scripts/core/motion";

export default function reveal(root: HTMLElement) {
  const items = Array.from(root.querySelectorAll<HTMLElement>("[data-reveal]"));
  if (!items.length) return;

  // matchMedia runs the callback only when motion is allowed, and reverts everything on cleanup.
  const mm = gsap.matchMedia();
  mm.add("(prefers-reduced-motion: no-preference)", () => {
    ScrollTrigger.batch(items, {
      start: "top 92%",
      once: true,
      onEnter: (batch) =>
        gsap.to(batch, {
          opacity: 1,
          y: 0,
          duration: DUR.slow,
          ease: EASE.swiss,
          stagger: 0.08,
          overwrite: true,
        }),
    });
  });

  return () => mm.revert();
}
