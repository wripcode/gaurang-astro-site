export const motionOK = () => !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Mirrors --dur-fast / --dur-med in tokens.css. */
export const DUR = { fast: 0.28, med: 0.42, slow: 0.8 } as const;

/** "expo.out" is the closest built-in to --ease-swiss (cubic-bezier(0.22, 1, 0.36, 1)). */
export const EASE = { out: "power3.out", in: "power2.in", swiss: "expo.out" } as const;
