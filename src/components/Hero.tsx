import { useEffect, useMemo, useRef } from "react";
import { useGSAPContext } from "../hooks/useGSAPContext";

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const heroName = useMemo(() => "MOHAMED FAYAS".split(""), []);

  useEffect(() => {
    const section = sectionRef.current;

    if (!section) {
      return;
    }

    const isTouchDevice = window.matchMedia("(pointer: coarse)").matches;
    const isCompactLayout = window.matchMedia("(max-width: 900px)").matches;

    if (isTouchDevice || isCompactLayout) {
      return;
    }

    const letterMasks = Array.from(section.querySelectorAll<HTMLElement>(".about-name-mask"));

    const clearHoveredLetter = () => {
      letterMasks.forEach((letter) => letter.classList.remove("is-name-hovered"));
    };

    const updateHoveredLetter = (event: PointerEvent) => {
      const sectionRect = section.getBoundingClientRect();

      if (
        event.clientX < sectionRect.left ||
        event.clientX > sectionRect.right ||
        event.clientY < sectionRect.top ||
        event.clientY > sectionRect.bottom
      ) {
        clearHoveredLetter();
        return;
      }

      let activeLetter: HTMLElement | undefined;
      let activeLetterDistance = Number.POSITIVE_INFINITY;

      letterMasks.forEach((letter) => {
        const piece = letter.querySelector<HTMLElement>(".about-name-piece");

        if (!piece || !piece.textContent?.trim()) {
          return;
        }

        const rect = piece.getBoundingClientRect();
        const cursorRadius = 26;
        const hitSlopX = Math.min(Math.max(rect.width * 0.14, cursorRadius), 64);
        const hitSlopTop = Math.min(Math.max(rect.height * 0.2, cursorRadius), 84);
        const hitSlopBottom = Math.min(Math.max(rect.height * 0.42, cursorRadius * 1.8), 132);
        const isInsideLetter =
          event.clientX >= rect.left - hitSlopX &&
          event.clientX <= rect.right + hitSlopX &&
          event.clientY >= rect.top - hitSlopTop &&
          event.clientY <= rect.bottom + hitSlopBottom;

        if (isInsideLetter) {
          const letterCenterX = rect.left + rect.width / 2;
          const letterCenterY = rect.top + rect.height / 2;
          const distance = Math.hypot(event.clientX - letterCenterX, event.clientY - letterCenterY);

          if (distance < activeLetterDistance) {
            activeLetterDistance = distance;
            activeLetter = letter;
          }
        }
      });

      letterMasks.forEach((letter) => {
        letter.classList.toggle("is-name-hovered", letter === activeLetter);
      });
    };

    window.addEventListener("pointermove", updateHoveredLetter);
    window.addEventListener("pointerleave", clearHoveredLetter);

    return () => {
      window.removeEventListener("pointermove", updateHoveredLetter);
      window.removeEventListener("pointerleave", clearHoveredLetter);
    };
  }, []);

  useGSAPContext(sectionRef, ({ gsap, ScrollTrigger, reducedMotion }) => {
    const section = sectionRef.current;
    const isCompactLayout = window.matchMedia("(max-width: 900px)").matches;

    if (!section) {
      return;
    }

    if (reducedMotion) {
      gsap.set(".about-name-line, .about-name-piece, .about-name-caption, .about-hero-note", {
        clearProps: "all",
        opacity: 1
      });
      return;
    }

    const projectsAnchor = document.querySelector<HTMLElement>(".projects-anchor");

    ScrollTrigger.create({
      trigger: section,
      start: "top top",
      endTrigger: projectsAnchor ?? undefined,
      end: projectsAnchor ? "top top" : "+=100%",
      pin: section,
      pinSpacing: false,
      anticipatePin: 1,
      invalidateOnRefresh: true
    });

    gsap.fromTo(
      ".about-name-line",
      { opacity: 0, scale: 0.96, filter: "blur(14px)" },
      {
        opacity: 1,
        scale: 1,
        filter: "blur(0px)",
        duration: 1.05,
        ease: "power3.out"
      }
    );

    gsap.fromTo(
      ".about-name-piece",
      { opacity: 0, y: 18 },
      {
        opacity: 1,
        y: 0,
        stagger: 0.018,
        duration: 0.62,
        delay: 0.14,
        ease: "power2.out"
      }
    );

    gsap.fromTo(
      ".about-name-caption, .about-hero-note",
      { y: 28, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        stagger: 0.12,
        duration: 0.8,
        delay: 0.28,
        ease: "power2.out"
      }
    );

    gsap.to(".about-hero-media img", {
      yPercent: isCompactLayout ? 7 : 16,
      scale: 1.08,
      ease: "none",
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top top",
        end: "bottom top",
        scrub: isCompactLayout ? 1.45 : 1
      }
    });

    ScrollTrigger.refresh();
  });

  return (
    <section className="about-hero-page home-hero section-shell" id="hero" ref={sectionRef}>
      <div className="about-hero-media" aria-hidden="true">
        <img src="/assets/hero-cinematic.png" alt="" />
      </div>
      <div className="about-hero-shade" aria-hidden="true" />

      <div className="about-hero-inner">
        <h1 className="about-page-name" aria-label="Mohamed Fayas">
          <span className="about-name-line">
            {heroName.map((letter, index) => (
              <span className="about-name-mask" key={`${letter}-${index}`}>
                <span className="about-name-piece" data-cursor="NAME">{letter === " " ? "\u00A0" : letter}</span>
              </span>
            ))}
          </span>
        </h1>

        <p
          className="about-name-caption"
          aria-label="Software engineering graduate building full-stack web applications, landing pages, websites and analytics dashboards."
        >
          <span className="caption-copy-full" aria-hidden="true">
            Software engineering graduate building full-stack web applications,
            landing pages, websites and analytics dashboards.
          </span>
          <span className="caption-copy-mobile" aria-hidden="true">
            <span>Software engineering graduate building full-stack</span>
            <span>web applications, landing pages, websites and</span>
            <span>analytics dashboards.</span>
          </span>
        </p>

        <p className="about-hero-note">
          <span>Scroll to explore</span>
        </p>
      </div>
    </section>
  );
}
