/**
 * The ONLY file that knows about Astro's ClientRouter events.
 * Modules, GSAP code, CSS and components must not listen to astro:* events.
 *
 * Two scopes:
 *  - persistent: header and footer. They use transition:persist, so they mount once.
 *  - page: everything inside <main>. Destroyed before the swap, mounted after it.
 */
import { gsap, ScrollTrigger } from "./gsap";
import { mount, type Mounted } from "./modules";
import { DUR, motionOK } from "./motion";
import { syncActiveLinks } from "./page";

let page: Mounted | null = null;
let mountedMain: Element | null = null;

const getMain = () => document.querySelector<HTMLElement>("main");

/** Idempotent: a second call for the same <main> does nothing, so double events are safe. */
function mountPage() {
  const main = getMain();
  if (!main || main === mountedMain) return;
  page?.destroy();
  mountedMain = main;
  page = mount(main);
  syncActiveLinks(window.location.pathname);
  ScrollTrigger.refresh();
}

export function initRouter() {
  // 1. Persistent UI: mount once, never destroy.
  mount(document, (el) => el.closest("main") === null);

  // 2. Leave animation. Wrapping the loader makes the router wait for the fade-out.
  document.addEventListener("astro:before-preparation", (event) => {
    const original = event.loader;
    event.loader = async () => {
      page?.destroy(); // kills tweens + ScrollTriggers of the old page
      page = null;
      mountedMain = null;
      const main = getMain();
      if (main && motionOK()) {
        // Only content cells fade. Rails, borders and crosshairs stay still.
        await gsap.to(main.querySelectorAll(".content-cell"), {
          opacity: 0,
          duration: DUR.fast,
          ease: "power2.in",
        });
      }
      await original();
    };
  });

  // 3. After every navigation (and on first load): mount the new page's modules.
  document.addEventListener("astro:page-load", mountPage);

  // 4. First load: do not depend on astro:page-load having fired already.
  mountPage();

  document.fonts?.ready.then(() => ScrollTrigger.refresh());
}
