/** Main navigation. Add a page here and it shows up in the header. */
export const nav = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about/" },
  { label: "Lab", href: "/lab/" },
  { label: "Writing", href: "/writing/" },
  { label: "Contact", href: "/contact/" },
] as const;

/** Secondary links shown in the site footer. */
export const footerNav = [
  { label: "Components", href: "/components/" },
  { label: "Style guide", href: "/style-guide/" },
] as const;

/** Footer explore column links (existing site routes). */
export const footerExplore = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about/" },
  { label: "Lab", href: "/lab/" },
  { label: "Writing", href: "/writing/" },
  { label: "Contact", href: "/contact/" },
  { label: "Components", href: "/components/" },
  { label: "Style guide", href: "/style-guide/" },
] as const;
