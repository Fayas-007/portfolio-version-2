import { RefObject, useEffect } from "react";
import { useReducedMotion } from "./useReducedMotion";

type GSAPSetup = (helpers: {
  gsap: typeof import("gsap").gsap;
  ScrollTrigger: typeof import("gsap/ScrollTrigger").ScrollTrigger;
  reducedMotion: boolean;
}) => void | (() => void);

export function useGSAPContext<T extends HTMLElement>(
  scope: RefObject<T>,
  setup: GSAPSetup,
  dependencies: unknown[] = []
) {
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    let context: { revert: () => void } | undefined;
    let setupCleanup: (() => void) | undefined;
    let disposed = false;

    async function init() {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger")
      ]);

      if (disposed || !scope.current) {
        return;
      }

      gsap.registerPlugin(ScrollTrigger);
      context = gsap.context(() => {
        const cleanup = setup({ gsap, ScrollTrigger, reducedMotion });

        if (typeof cleanup === "function") {
          setupCleanup = cleanup;
        }
      }, scope);
    }

    init();

    return () => {
      disposed = true;
      setupCleanup?.();
      context?.revert();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [scope, reducedMotion, ...dependencies]);
}
