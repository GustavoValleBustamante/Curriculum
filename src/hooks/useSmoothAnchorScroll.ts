import { useEffect } from "react";
import gsap from "gsap";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";

gsap.registerPlugin(ScrollToPlugin);

const NAVBAR_OFFSET = 80;

/** Intercepts every in-page `<a href="#id">` click and replaces the native
 * (or CSS `scroll-behavior: smooth`) jump with a short GSAP-eased scroll,
 * so section-to-section navigation feels consistent everywhere. */
export function useSmoothAnchorScroll() {
  useEffect(() => {
    function handleClick(e: MouseEvent) {
      const anchor = (e.target as HTMLElement).closest('a[href^="#"]');
      if (!anchor) return;

      const hash = anchor.getAttribute("href");
      if (!hash || hash.length < 2) return;

      const target = document.querySelector(hash);
      if (!target) return;

      e.preventDefault();
      gsap.to(window, {
        duration: 0.55,
        ease: "power2.inOut",
        scrollTo: { y: target, offsetY: NAVBAR_OFFSET },
      });
      history.pushState(null, "", hash);
    }

    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, []);
}
