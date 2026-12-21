/// <reference path="../.astro/types.d.ts" />

declare namespace astroHTML.JSX {
  interface ScriptHTMLAttributes {
    kineticos?: boolean;
    "ko-pixel-blast"?: boolean;
  }

  interface HTMLAttributes {
    "ko-effect"?: string;
    "ko-color"?: string;
    "ko-variant"?: string;
    "ko-pixel-size"?: string;
    "ko-density"?: string;
    "ko-edge-fade"?: string;
    "ko-fps"?: string;
  }
}

interface Window {
  /** Set by src/scripts/main.ts. The head script uses it as a failsafe. */
  __gvReady?: boolean;
  /** Set by the head script if main.ts never started. */
  __gvNoJs?: boolean;
  /** KineticOS global controller mounted by @kineticos/core CDN script. */
  KineticOS?: {
    refresh: () => void;
    destroy: (el: Element) => void;
    destroyAll: () => void;
  };
}
