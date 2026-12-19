/**
 * <div data-module="about-orbit"> -> Interactive Isometric Viewport for Section 06 ("About Me").
 * Calmly cycles 01 -> 02 -> 03 every 4.5s (under prefers-reduced-motion: no-preference),
 * pauses and locks to any left row on hover/focus/tap, and keeps row highlight & viewport synced 1:1.
 */
import { motionOK } from "@/scripts/core/motion";

type OrbitId = "1" | "2" | "3";

const ORDER: OrbitId[] = ["1", "2", "3"];
const CYCLE_MS = 4500;

function isOrbitId(value: string | undefined): value is OrbitId {
  return value === "1" || value === "2" || value === "3";
}

export default function aboutOrbit(root: HTMLElement) {
  const triggers = Array.from(
    root.querySelectorAll<HTMLElement>("[data-orbit-trigger]"),
  );
  const viewport = root.querySelector<HTMLElement>("[data-orbit-viewport]");
  const counterEl = root.querySelector<HTMLElement>("[data-orbit-counter]");
  const labelEl = root.querySelector<HTMLElement>("[data-orbit-label]");
  const isTouch = window.matchMedia("(hover: none)").matches;

  let activeId: OrbitId = isOrbitId(root.dataset.active)
    ? root.dataset.active
    : "1";
  let pausedByHover = false;
  let pausedByFocus = false;
  let lockedByClick = false;
  let timerId = 0;

  const captions = new Map<OrbitId, string>();
  for (const el of triggers) {
    const id = el.dataset.orbitTrigger;
    const caption = el.dataset.orbitCaption;
    if (isOrbitId(id) && caption) {
      captions.set(id, caption);
    }
  }

  const renderState = (next: OrbitId) => {
    activeId = next;
    root.dataset.active = next;
    if (counterEl) counterEl.textContent = `0${next} / 03`;
    const nextCaption = captions.get(next);
    if (labelEl && nextCaption) labelEl.textContent = nextCaption;
  };

  const stopTimer = () => {
    window.clearInterval(timerId);
    timerId = 0;
  };

  const startTimer = () => {
    stopTimer();
    if (!motionOK() || pausedByHover || pausedByFocus || lockedByClick) return;
    timerId = window.setInterval(() => {
      const idx = ORDER.indexOf(activeId);
      const next = ORDER[(idx + 1) % ORDER.length];
      renderState(next);
    }, CYCLE_MS);
  };

  renderState(activeId);
  startTimer();

  const cleanups: Array<() => void> = [stopTimer];

  for (const el of triggers) {
    const id = el.dataset.orbitTrigger;
    if (!isOrbitId(id)) continue;

    if (!isTouch) {
      const onEnter = () => {
        pausedByHover = true;
        stopTimer();
        renderState(id);
      };
      const onFocus = () => {
        pausedByFocus = true;
        stopTimer();
        renderState(id);
      };
      el.addEventListener("mouseenter", onEnter);
      el.addEventListener("focus", onFocus);
      cleanups.push(() => {
        el.removeEventListener("mouseenter", onEnter);
        el.removeEventListener("focus", onFocus);
      });
    }

    const onClick = () => {
      lockedByClick = true;
      stopTimer();
      renderState(id);
    };
    const onKeyDown = (event: Event) => {
      const keyEvent = event as KeyboardEvent;
      if (keyEvent.key === "Enter" || keyEvent.key === " ") {
        keyEvent.preventDefault();
        lockedByClick = true;
        stopTimer();
        renderState(id);
      }
    };
    el.addEventListener("click", onClick);
    el.addEventListener("keydown", onKeyDown);
    cleanups.push(() => {
      el.removeEventListener("click", onClick);
      el.removeEventListener("keydown", onKeyDown);
    });
  }

  if (viewport) {
    const advanceManual = () => {
      lockedByClick = false;
      const idx = ORDER.indexOf(activeId);
      const next = ORDER[(idx + 1) % ORDER.length];
      renderState(next);
      startTimer();
    };
    const onKeyDown = (event: Event) => {
      const keyEvent = event as KeyboardEvent;
      if (keyEvent.key === "Enter" || keyEvent.key === " ") {
        keyEvent.preventDefault();
        advanceManual();
      }
    };
    viewport.addEventListener("click", advanceManual);
    viewport.addEventListener("keydown", onKeyDown);
    cleanups.push(() => {
      viewport.removeEventListener("click", advanceManual);
      viewport.removeEventListener("keydown", onKeyDown);
    });
  }

  if (!isTouch) {
    const onMouseLeave = () => {
      pausedByHover = false;
      lockedByClick = false;
      startTimer();
    };
    const onFocusOut = (event: FocusEvent) => {
      const related = event.relatedTarget as Node | null;
      if (related && root.contains(related)) return;
      pausedByFocus = false;
      lockedByClick = false;
      startTimer();
    };
    root.addEventListener("mouseleave", onMouseLeave);
    root.addEventListener("focusout", onFocusOut);
    cleanups.push(() => {
      root.removeEventListener("mouseleave", onMouseLeave);
      root.removeEventListener("focusout", onFocusOut);
    });
  }

  return () => {
    for (const fn of cleanups) fn();
  };
}
