export const formatDate = (date: Date) =>
  new Intl.DateTimeFormat("en-GB", { day: "2-digit", month: "short", year: "numeric" })
    .format(date)
    .toUpperCase();

/** "/lab/" matches "/lab/" and "/lab/some-entry/". "/" only matches "/". */
export const isActivePath = (current: string, href: string) =>
  href === "/" ? current === "/" : current.startsWith(href);
