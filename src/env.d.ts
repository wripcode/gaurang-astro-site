/// <reference path="../.astro/types.d.ts" />

interface Window {
  /** Set by src/scripts/main.ts. The head script uses it as a failsafe. */
  __gvReady?: boolean;
  /** Set by the head script if main.ts never started. */
  __gvNoJs?: boolean;
}
