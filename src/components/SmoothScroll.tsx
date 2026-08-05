import { ReactNode, useEffect } from "react";
import { useReducedMotion } from "../hooks/useReducedMotion";

type SmoothScrollProps = {
  children: ReactNode;
};

export function SmoothScroll({ children }: SmoothScrollProps) {
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const previousScrollRestoration = window.history.scrollRestoration;
    const navigationEntry = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined;
    const isPageReload = navigationEntry?.type === "reload";

    window.history.scrollRestoration = "manual";

    if (reducedMotion) {
      if (isPageReload || !window.location.hash) {
        if (isPageReload && window.location.hash) {
          window.history.replaceState(null, "", window.location.pathname);
        }

        window.scrollTo({ top: 0, left: 0, behavior: "auto" });
      }

      return () => {
        window.history.scrollRestoration = previousScrollRestoration;
      };
    }

    let cleanup = () => {};
    let disposed = false;

    async function init() {
      const Lenis = (await import("lenis")).default;
      const { gsap } = await import("gsap");
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");

      if (disposed) {
        return;
      }

      gsap.registerPlugin(ScrollTrigger);

      const lenis = new Lenis({
        lerp: 0.08,
        wheelMultiplier: 0.9,
        touchMultiplier: 1.1
      });

      lenis.on("scroll", () => {
        ScrollTrigger.update();
        window.dispatchEvent(new Event("portfolio:scroll"));
      });

      const getScrollOffset = () => {
        const header = document.querySelector<HTMLElement>(".site-header");
        return -((header?.getBoundingClientRect().height ?? 76) + 10);
      };

      const getScrollDuration = (target: HTMLElement | number) => {
        if (typeof target === "number") {
          return 1.25;
        }

        const duration = Number(target.dataset.scrollDuration);
        return Number.isFinite(duration) && duration > 0 ? duration : 1.25;
      };

      const getScrollOffsetForTarget = (target: HTMLElement | number) => {
        if (typeof target === "number") {
          return 0;
        }

        if (target.hasAttribute("data-scroll-anchor")) {
          return 0;
        }

        return getScrollOffset();
      };

      const scrollTo = (target: HTMLElement | number, immediate = false) => {
        lenis.scrollTo(target, {
          offset: getScrollOffsetForTarget(target),
          duration: immediate ? 0 : getScrollDuration(target),
          immediate,
          easing: (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - Math.pow(-2 * t + 2, 3) / 2)
        });
      };

      const getHashScrollTarget = (target: HTMLElement) =>
        target.querySelector<HTMLElement>("[data-scroll-anchor]") ?? target;

      const scrollToHash = (hash: string, immediate = false) => {
        const id = decodeURIComponent(hash.replace(/^#/, ""));
        const target = document.getElementById(id);

        if (target) {
          scrollTo(getHashScrollTarget(target), immediate);
          return true;
        }

        return false;
      };

      const hashRetryTimers: number[] = [];

      const retryScrollToHash = (hash: string, immediate = false) => {
        let didScroll = false;

        for (let attempt = 0; attempt < 8; attempt += 1) {
          const timer = window.setTimeout(() => {
            if (didScroll) {
              return;
            }

            ScrollTrigger.refresh();
            didScroll = scrollToHash(hash, immediate && attempt === 0);
          }, 80 + attempt * 160);

          hashRetryTimers.push(timer);
        }
      };

      const handleAnchorClick = (event: MouseEvent) => {
        if (
          event.defaultPrevented ||
          event.button !== 0 ||
          event.metaKey ||
          event.ctrlKey ||
          event.shiftKey ||
          event.altKey
        ) {
          return;
        }

        const target = event.target;

        if (!(target instanceof Element)) {
          return;
        }

        const anchor = target.closest<HTMLAnchorElement>("a[href]");

        if (!anchor || anchor.target === "_blank" || anchor.hasAttribute("download")) {
          return;
        }

        const href = anchor.getAttribute("href");

        if (!href || href.startsWith("mailto:") || href.startsWith("tel:")) {
          return;
        }

        const url = new URL(anchor.href);

        if (url.origin !== window.location.origin) {
          return;
        }

        const currentPath = window.location.pathname.replace(/\/$/, "") || "/";
        const linkPath = url.pathname.replace(/\/$/, "") || "/";

        if (currentPath !== linkPath) {
          event.preventDefault();
          window.history.pushState(null, "", `${url.pathname}${url.hash}`);
          window.dispatchEvent(new Event("portfolio:navigate"));

          if (url.hash) {
            retryScrollToHash(url.hash);
            return;
          }

          scrollTo(0);
          return;
        }

        if (url.hash) {
          const targetSection = document.getElementById(decodeURIComponent(url.hash.slice(1)));

          if (!targetSection) {
            return;
          }

          event.preventDefault();
          window.history.pushState(null, "", `${url.pathname}${url.hash}`);
          window.dispatchEvent(new Event("portfolio:navigate"));
          scrollTo(getHashScrollTarget(targetSection));
          return;
        }

        event.preventDefault();
        window.history.pushState(null, "", url.pathname);
        window.dispatchEvent(new Event("portfolio:navigate"));
        scrollTo(0);
      };

      document.addEventListener("click", handleAnchorClick);

      const pendingHash = window.sessionStorage.getItem("pending-scroll-hash");

      if (pendingHash) {
        window.sessionStorage.removeItem("pending-scroll-hash");
        retryScrollToHash(pendingHash, true);
      } else if (isPageReload || !window.location.hash) {
        if (isPageReload && window.location.hash) {
          window.history.replaceState(null, "", window.location.pathname);
        }

        window.setTimeout(() => {
          ScrollTrigger.refresh();
          scrollTo(0, true);
        }, 0);
      } else if (window.location.hash) {
        retryScrollToHash(window.location.hash, true);
      }

      const tick = (time: number) => {
        lenis.raf(time * 1000);
      };

      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);

      cleanup = () => {
        hashRetryTimers.forEach((timer) => window.clearTimeout(timer));
        document.removeEventListener("click", handleAnchorClick);
        gsap.ticker.remove(tick);
        lenis.destroy();
      };

      if (disposed) {
        cleanup();
      }
    }

    init().catch((error) => {
      if (!disposed) {
        console.error("Smooth scroll failed to initialize", error);
      }
    });

    return () => {
      disposed = true;
      cleanup();
      window.history.scrollRestoration = previousScrollRestoration;
    };
  }, [reducedMotion]);

  return <>{children}</>;
}
