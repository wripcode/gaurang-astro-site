/** Marks the current page's link in the header. Needed because the header persists across pages. */
export function syncActiveLinks(pathname: string) {
  document.querySelectorAll<HTMLAnchorElement>("[data-nav-link]").forEach((a) => {
    const href = new URL(a.href).pathname;
    const active = href === "/" ? pathname === "/" : pathname.startsWith(href);
    if (active) a.setAttribute("aria-current", "page");
    else a.removeAttribute("aria-current");
  });
}
