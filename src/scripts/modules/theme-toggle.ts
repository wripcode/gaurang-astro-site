/**
 * <button data-module="theme-toggle"> -> switches light/dark and syncs label + ARIA state.
 * The first paint is handled by ThemeInit.astro (inline, in <head>). This only handles clicks and sync.
 */
const KEY = "gv-theme";

function syncToggle(btn: HTMLElement, light: boolean) {
  btn.setAttribute("aria-pressed", String(light));
  btn.setAttribute(
    "aria-label",
    light ? "Switch to dark mode" : "Switch to light mode",
  );
  const label = btn.querySelector<HTMLElement>("[data-theme-label]");
  if (label) {
    label.textContent = light ? "Dark mode" : "Light mode";
  }
}

export default function themeToggle(el: HTMLElement) {
  const root = document.documentElement;
  const isLight = () => root.dataset.theme === "light";

  const onClick = () => {
    const next = isLight() ? "dark" : "light";
    root.dataset.theme = next;
    try {
      localStorage.setItem(KEY, next);
    } catch {
      // storage blocked: the choice lasts until the next full page load
    }
    document
      .querySelectorAll<HTMLElement>('[data-module="theme-toggle"]')
      .forEach((btn) => syncToggle(btn, next === "light"));
  };

  syncToggle(el, isLight());
  el.addEventListener("click", onClick);
  return () => el.removeEventListener("click", onClick);
}
