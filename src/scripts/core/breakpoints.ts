/** Mirror of the breakpoints written in CSS. CSS variables cannot be used inside @media. */
export const BP = { lg: 1120, md: 820, sm: 640 } as const;

export const mq = {
  lg: `(max-width: ${BP.lg}px)`,
  md: `(max-width: ${BP.md}px)`,
  sm: `(max-width: ${BP.sm}px)`,
} as const;
