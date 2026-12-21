/**
 * <div data-module="kineticos-bg" ko-effect="pixel-blast">
 * Keeps the KineticOS background shader color synchronized with `--bg-effect` across light/dark theme switches.
 */
import { motionOK } from "@/scripts/core/motion";

export default function kineticosBg(root: HTMLElement) {
  if (!motionOK()) return;

  const syncColor = (refreshEffect: boolean) => {
    const color = getComputedStyle(document.documentElement)
      .getPropertyValue("--bg-effect")
      .trim();
    if (!color || root.getAttribute("ko-color") === color) return;

    root.setAttribute("ko-color", color);
    if (refreshEffect && window.KineticOS) {
      window.KineticOS.destroy(root);
      window.KineticOS.refresh();
    }
  };

  syncColor(false);

  const observer = new MutationObserver(() => syncColor(true));
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme"],
  });

  return () => observer.disconnect();
}
