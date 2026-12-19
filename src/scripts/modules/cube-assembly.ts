/**
 * <div data-module="cube-assembly"> -> interactive Complexity (00%) <-> Clarity (100%) instrument.
 * Desktop: aligns on hover/focus of the right hero cell OR the primary "LET'S TALK" CTA.
 * Touch (hover: none): auto-plays Complexity -> Clarity 1.5s after load, tap toggles.
 */
import { motionOK } from "@/scripts/core/motion";

type State = "complexity" | "clarity";

export default function cubeAssembly(root: HTMLElement) {
  const driftEl = root.querySelector<HTMLElement>("[data-cube-drift]");
  const noiseEl = root.querySelector<HTMLElement>("[data-cube-noise]");
  const statusEl = root.querySelector<HTMLElement>("[data-cube-status]");
  const cueEl = root.querySelector<HTMLElement>("[data-cube-cue]");

  const heroSection = root.closest(".hero");
  const visualCell = root.closest<HTMLElement>("[data-hero-visual]") ?? root;
  const primaryCta =
    heroSection?.querySelector<HTMLElement>("[data-hero-primary-cta]") ?? null;
  const isTouch = window.matchMedia("(hover: none)").matches;

  let currentState: State =
    root.dataset.state === "clarity" ? "clarity" : "complexity";
  let currentDrift = currentState === "clarity" ? 0 : 38;
  let rafId = 0;
  let autoTimer: number | undefined;
  let hoveredCell = false;
  let focusedCell = false;
  let hoveredCta = false;
  let focusedCta = false;

  const idleCue = () => (isTouch ? "TAP TO ALIGN" : "HOVER TO ALIGN");

  const animateDrift = (target: number) => {
    window.cancelAnimationFrame(rafId);
    if (!driftEl) return;
    if (!motionOK()) {
      currentDrift = target;
      driftEl.textContent = `${String(target).padStart(2, "0")}°`;
      return;
    }

    const startVal = currentDrift;
    const startTime = performance.now();
    const duration = 600;

    const tick = (now: number) => {
      const progress = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      currentDrift = Math.round(startVal + (target - startVal) * eased);
      driftEl.textContent = `${String(currentDrift).padStart(2, "0")}°`;
      if (progress < 1) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    rafId = window.requestAnimationFrame(tick);
  };

  const applyState = (next: State) => {
    if (next === currentState) return;
    currentState = next;
    root.dataset.state = next;
    root.setAttribute("aria-pressed", String(next === "clarity"));

    const aligned = next === "clarity";
    animateDrift(aligned ? 0 : 38);
    if (noiseEl) noiseEl.textContent = aligned ? "ZERO" : "HIGH";
    if (statusEl) statusEl.textContent = aligned ? "LOCKED" : "FRAGMENTED";
    if (cueEl) cueEl.textContent = aligned ? "SYSTEM ALIGNED" : idleCue();
  };

  if (cueEl && currentState === "complexity") {
    cueEl.textContent = idleCue();
  }

  const syncDesktopHover = () => {
    const active = hoveredCell || focusedCell || hoveredCta || focusedCta;
    applyState(active ? "clarity" : "complexity");
  };

  const cleanups: Array<() => void> = [];

  if (isTouch) {
    autoTimer = window.setTimeout(() => {
      applyState("clarity");
    }, 1500);

    const onTap = () => {
      window.clearTimeout(autoTimer);
      applyState(currentState === "clarity" ? "complexity" : "clarity");
    };

    root.addEventListener("click", onTap);
    cleanups.push(() => root.removeEventListener("click", onTap));
  } else {
    const onCellEnter = () => {
      hoveredCell = true;
      syncDesktopHover();
    };
    const onCellLeave = () => {
      hoveredCell = false;
      syncDesktopHover();
    };
    const onCellFocus = () => {
      focusedCell = true;
      syncDesktopHover();
    };
    const onCellBlur = () => {
      focusedCell = false;
      syncDesktopHover();
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        applyState(currentState === "clarity" ? "complexity" : "clarity");
      }
    };

    visualCell.addEventListener("mouseenter", onCellEnter);
    visualCell.addEventListener("mouseleave", onCellLeave);
    root.addEventListener("focus", onCellFocus);
    root.addEventListener("blur", onCellBlur);
    root.addEventListener("keydown", onKeyDown);

    cleanups.push(() => {
      visualCell.removeEventListener("mouseenter", onCellEnter);
      visualCell.removeEventListener("mouseleave", onCellLeave);
      root.removeEventListener("focus", onCellFocus);
      root.removeEventListener("blur", onCellBlur);
      root.removeEventListener("keydown", onKeyDown);
    });

    if (primaryCta) {
      const onCtaEnter = () => {
        hoveredCta = true;
        syncDesktopHover();
      };
      const onCtaLeave = () => {
        hoveredCta = false;
        syncDesktopHover();
      };
      const onCtaFocus = () => {
        focusedCta = true;
        syncDesktopHover();
      };
      const onCtaBlur = () => {
        focusedCta = false;
        syncDesktopHover();
      };

      primaryCta.addEventListener("mouseenter", onCtaEnter);
      primaryCta.addEventListener("mouseleave", onCtaLeave);
      primaryCta.addEventListener("focus", onCtaFocus);
      primaryCta.addEventListener("blur", onCtaBlur);

      cleanups.push(() => {
        primaryCta.removeEventListener("mouseenter", onCtaEnter);
        primaryCta.removeEventListener("mouseleave", onCtaLeave);
        primaryCta.removeEventListener("focus", onCtaFocus);
        primaryCta.removeEventListener("blur", onCtaBlur);
      });
    }
  }

  return () => {
    window.clearTimeout(autoTimer);
    window.cancelAnimationFrame(rafId);
    cleanups.forEach((off) => off());
  };
}
