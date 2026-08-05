import { useEffect, useRef } from "react";

export function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const isTouch = window.matchMedia("(pointer: coarse)").matches;
    const isCompactLayout = window.matchMedia("(max-width: 900px)").matches;

    if (isTouch || isCompactLayout || !cursorRef.current) {
      return;
    }

    const cursor = cursorRef.current;
    let pointerX = -100;
    let pointerY = -100;

    const getExpandedNameTarget = () => {
      let activeTarget: HTMLElement | undefined;
      let activeTargetDistance = Number.POSITIVE_INFINITY;
      const namePieces = Array.from(document.querySelectorAll<HTMLElement>(".about-name-piece[data-cursor]"));

      namePieces.forEach((piece) => {
        if (!piece.textContent?.trim()) {
          return;
        }

        const rect = piece.getBoundingClientRect();
        const cursorRadius = 26;
        const hitSlopX = Math.min(Math.max(rect.width * 0.14, cursorRadius), 64);
        const hitSlopTop = Math.min(Math.max(rect.height * 0.2, cursorRadius), 84);
        const hitSlopBottom = Math.min(Math.max(rect.height * 0.42, cursorRadius * 1.8), 132);
        const isInsideTarget =
          pointerX >= rect.left - hitSlopX &&
          pointerX <= rect.right + hitSlopX &&
          pointerY >= rect.top - hitSlopTop &&
          pointerY <= rect.bottom + hitSlopBottom;

        if (isInsideTarget) {
          const targetCenterX = rect.left + rect.width / 2;
          const targetCenterY = rect.top + rect.height / 2;
          const distance = Math.hypot(pointerX - targetCenterX, pointerY - targetCenterY);

          if (distance < activeTargetDistance) {
            activeTargetDistance = distance;
            activeTarget = piece;
          }
        }
      });

      return activeTarget;
    };

    const updateHoverTarget = () => {
      const hoveredElement = document.elementFromPoint(pointerX, pointerY);
      const target = hoveredElement?.closest<HTMLElement>("a, button, [data-cursor]") ?? getExpandedNameTarget();
      const label = target?.dataset.cursor === "VIEW" ? "VIEW" : "";

      if (target) {
        cursor.dataset.active = "true";
      } else {
        cursor.dataset.active = "false";
      }

      if (label) {
        cursor.dataset.label = label;
      } else {
        delete cursor.dataset.label;
      }
    };

    const move = (event: MouseEvent) => {
      pointerX = event.clientX;
      pointerY = event.clientY;
      cursor.style.setProperty("--cursor-x", `${pointerX}px`);
      cursor.style.setProperty("--cursor-y", `${pointerY}px`);
      updateHoverTarget();
    };

    const reset = () => {
      cursor.dataset.active = "false";
      delete cursor.dataset.label;
    };

    document.body.dataset.cursor = "enabled";
    window.addEventListener("mousemove", move);
    window.addEventListener("scroll", updateHoverTarget, { passive: true });
    window.addEventListener("portfolio:scroll", updateHoverTarget);
    window.addEventListener("mouseleave", reset);

    return () => {
      document.body.dataset.cursor = "disabled";
      window.removeEventListener("mousemove", move);
      window.removeEventListener("scroll", updateHoverTarget);
      window.removeEventListener("portfolio:scroll", updateHoverTarget);
      window.removeEventListener("mouseleave", reset);
    };
  }, []);

  return <div className="custom-cursor" ref={cursorRef} aria-hidden="true" />;
}
