/**
 * <button data-module="back-to-top"> -> scrolls smoothly (or instantly with reduced motion) to page top.
 */
import { motionOK } from "@/scripts/core/motion";

export default function backToTop(root: HTMLElement) {
  const onClick = () => {
    window.scrollTo({
      top: 0,
      behavior: motionOK() ? "smooth" : "auto",
    });
  };

  root.addEventListener("click", onClick);
  return () => root.removeEventListener("click", onClick);
}
