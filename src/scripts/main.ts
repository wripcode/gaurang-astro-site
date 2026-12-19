// The ONLY script entry. Loaded once from BaseLayout. Never import it anywhere else.
import { initRouter } from "@/scripts/core/router";

initRouter();
window.__gvReady = true; // tells the failsafe in ThemeInit.astro that JS started
