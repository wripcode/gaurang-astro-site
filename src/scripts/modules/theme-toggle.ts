/**
 * <button data-module="theme-toggle" aria-pressed="false"> -> switches dark/light.
 * The first paint is handled by ThemeInit.astro (inline, in <head>). This only handles clicks.
 */
const KEY = "gv-theme";

export default function themeToggle(el: HTMLElement) {
  const root = document.documentElement;
  const isLight = () => root.dataset.theme === "light";
  const render = () => el.setAttribute("aria-pressed", String(isLight()));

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
      .forEach((btn) =>
        btn.setAttribute("aria-pressed", String(next === "light")),
      );
  };

  render();
  el.addEventListener("click", onClick);
  return () => el.removeEventListener("click", onClick);
}
