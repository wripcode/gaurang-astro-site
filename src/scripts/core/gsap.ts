// The ONLY place that imports "gsap". Everything else imports from here.
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);
gsap.defaults({ ease: "power3.out", duration: 0.6 });
ScrollTrigger.config({ ignoreMobileResize: true });

export { gsap, ScrollTrigger };
