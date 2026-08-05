import { useMemo, useRef } from "react";
import { useGSAPContext } from "../hooks/useGSAPContext";

const focusRows = [
  ["01", "Web applications", "React interfaces connected to reliable back-end flows."],
  ["02", "Landing pages and websites", "Clean pages for businesses, products and portfolios."],
  ["03", "Analytics dashboards", "Power BI and data views that make information easier to use."]
];

const stackRows = [
  ["Frontend", "React", "TypeScript", "Tailwind", "Responsive UI"],
  ["Backend", "Node.js", "Express.js", "ASP.NET Core", "REST APIs"],
  ["Database", "SQL", "MongoDB", "Schema design", "Data modeling"],
  ["Analytics", "Power BI", "R Language", "Dashboards", "Reports"],
  ["Design", "Figma", "Framer", "Canva", "Interfaces"]
];

const educationRows = [
  [
    "Nov 2024 - 2026",
    "BEng (Hons) Software Engineering",
    "London Metropolitan University / ESOFT Metro Campus"
  ],
  [
    "Sep 2022 - Sep 2024",
    "HND in Computing and Software Engineering",
    "ICBT Campus, Sri Lanka"
  ],
  [
    "School",
    "G.C.E. Ordinary Level and Advanced Level",
    "K/Madina National School, Sri Lanka"
  ]
];

export function AboutTypography() {
  const pageRef = useRef<HTMLDivElement>(null);
  const heroName = useMemo(() => "MOHAMED FAYAS".split(""), []);

  useGSAPContext(pageRef, ({ gsap, ScrollTrigger, reducedMotion }) => {
    const revealTargets =
      ".about-page-kicker, .about-name-piece, .about-name-caption, .about-hero-note, .about-profile-copy, .about-focus-row, .about-tech-card, .about-education-row, .about-image-frame, .about-section-heading, .about-education-panel, .about-tech-zone";

    if (reducedMotion) {
      gsap.set(revealTargets, { clearProps: "all", opacity: 1 });
      gsap.set(".about-story-page, .about-education-page, .about-stack-page", {
        clearProps: "all"
      });
      return;
    }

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
      ".about-page-kicker, .about-name-caption, .about-hero-note",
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
      yPercent: 16,
      scale: 1.08,
      ease: "none",
      scrollTrigger: {
        trigger: ".about-hero-page",
        start: "top top",
        end: "bottom top",
        scrub: 1
      }
    });

    const sectionOpenPath = "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)";
    const techClosedPath = "polygon(46% 0%, 54% 0%, 62% 100%, 38% 100%)";
    const educationClosedPath = "polygon(0% 0%, 100% 0%, 56% 100%, 44% 100%)";
    const isCompactLayout = window.matchMedia("(max-width: 900px)").matches;

    const educationTimeline = gsap.timeline({ paused: true });

    educationTimeline
      .fromTo(
        ".about-education-panel",
        { clipPath: educationClosedPath },
        {
          clipPath: sectionOpenPath,
          duration: 0.95,
          ease: "power3.out"
        },
        0
      )
      .fromTo(
        ".about-education-page .about-section-heading h2, .about-education-page .about-section-heading p",
        { y: 54, opacity: 0, filter: "blur(12px)" },
        {
          y: 0,
          opacity: 1,
          filter: "blur(0px)",
          stagger: 0.08,
          duration: 0.72,
          ease: "power3.out"
        },
        0.16
      )
      .fromTo(
        ".about-education-row",
        { y: 56, opacity: 0, filter: "blur(10px)" },
        {
          y: 0,
          opacity: 1,
          filter: "blur(0px)",
          stagger: 0.1,
          duration: 0.72,
          ease: "power3.out"
        },
        0.34
      );

    ScrollTrigger.create({
      trigger: ".about-education-page",
      start: "top 82%",
      onEnter: () => educationTimeline.restart(),
      onEnterBack: () => educationTimeline.restart()
    });

    gsap.set(".about-tech-zone", { clipPath: techClosedPath });

    const techTimeline = gsap.timeline({
      scrollTrigger: {
        trigger: ".about-tech-zone",
        start: isCompactLayout ? "top 78%" : "top 84%",
        end: isCompactLayout ? undefined : "top 32%",
        scrub: isCompactLayout ? false : 1.2,
        toggleActions: isCompactLayout ? "restart none none reverse" : undefined,
        invalidateOnRefresh: !isCompactLayout
      }
    });

    techTimeline.to(
      ".about-tech-zone",
      {
        clipPath: sectionOpenPath,
        duration: isCompactLayout ? 1.05 : 1.25,
        ease: isCompactLayout ? "power3.out" : "none"
      }
    );

    const techContentTimeline = gsap.timeline({
      scrollTrigger: {
        trigger: ".about-tech-zone",
        start: "top 58%",
        toggleActions: "restart none none reverse"
      }
    });

    techContentTimeline
      .fromTo(
        ".about-tech-heading h2, .about-tech-heading p",
        { y: 54, opacity: 0, filter: "blur(12px)" },
        {
          y: 0,
          opacity: 1,
          filter: "blur(0px)",
          stagger: 0.08,
          duration: 0.72,
          ease: "power3.out"
        },
        0.16
      )
      .fromTo(
        ".about-tech-card",
        { y: 74, opacity: 0, scale: 0.96, rotate: -1.5, filter: "blur(10px)" },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          rotate: 0,
          filter: "blur(0px)",
          stagger: 0.09,
          duration: 0.82,
          ease: "power3.out"
        },
        0.28
      )
      .fromTo(
        ".about-tech-card div span",
        { y: 10, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.015,
          duration: 0.35,
          ease: "power2.out"
        },
        0.68
      );

    gsap.utils
      .toArray<HTMLElement>(".about-stack-page")
      .forEach((section) => {
        const heading = section.querySelectorAll(":scope > .about-section-heading h2, :scope > .about-section-heading p");

        gsap.fromTo(
          heading,
          { y: 54, opacity: 0, filter: "blur(10px)" },
          {
            y: 0,
            opacity: 1,
            filter: "blur(0px)",
            stagger: 0.08,
            ease: "power3.out",
            scrollTrigger: {
              trigger: section,
              start: "top 82%",
              end: "top 42%",
              scrub: 0.65
            }
          }
        );
      });

    const profileNameElement = pageRef.current?.querySelector<HTMLElement>(".about-profile-name");
    const profileName = profileNameElement?.dataset.typewriterText?.trim() || "Mohamed Fayas";
    const typewriterState = { progress: 0 };
    const updateProfileName = () => {
      if (!profileNameElement) {
        return;
      }

      const characterCount = Math.round(typewriterState.progress * profileName.length);
      profileNameElement.textContent = profileName.slice(0, characterCount);
    };

    const aboutTimeline = gsap.timeline({
      scrollTrigger: {
        trigger: ".about-story-page",
        start: "top 76%",
        toggleActions: "restart none restart reverse"
      }
    });

    aboutTimeline
      .set(typewriterState, { progress: 0 })
      .call(updateProfileName)
      .fromTo(
        ".about-image-frame",
        { x: -72, opacity: 0, clipPath: "inset(0% 100% 0% 0%)", filter: "blur(10px)" },
        {
          x: 0,
          opacity: 1,
          clipPath: "inset(0% 0% 0% 0%)",
          filter: "blur(0px)",
          duration: 0.9,
          ease: "power3.out"
        },
        0
      )
      .fromTo(
        ".about-profile-copy",
        { x: -46, opacity: 0, clipPath: "inset(0% 100% 0% 0%)" },
        {
          x: 0,
          opacity: 1,
          clipPath: "inset(0% 0% 0% 0%)",
          duration: 0.88,
          ease: "power3.out"
        },
        0.08
      )
      .fromTo(
        ".about-profile-eyebrow, .about-profile-hi",
        { x: -34, opacity: 0, filter: "blur(8px)" },
        {
          x: 0,
          opacity: 1,
          filter: "blur(0px)",
          stagger: 0.08,
          duration: 0.62,
          ease: "power3.out"
        },
        0.18
      )
      .to(
        typewriterState,
        {
          progress: 1,
          duration: 0.82,
          ease: "none",
          onUpdate: updateProfileName,
          onComplete: () => {
            if (profileNameElement) {
              profileNameElement.textContent = profileName;
            }
          },
          onReverseComplete: updateProfileName
        },
        0.38
      )
      .fromTo(
        ".about-profile-copy p:not(.about-profile-eyebrow)",
        { x: -36, opacity: 0, filter: "blur(8px)" },
        {
          x: 0,
          opacity: 1,
          filter: "blur(0px)",
          stagger: 0.1,
          duration: 0.68,
          ease: "power3.out"
        },
        1.02
      );

    gsap.fromTo(
      ".about-focus-row",
      { y: 42, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        stagger: 0.07,
        duration: 0.72,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".about-stack-page",
          start: "top 80%",
          end: "top 34%",
          scrub: 0.65
        }
      }
    );

    ScrollTrigger.refresh();
  });

  return (
    <div className="about-page" ref={pageRef}>
      <section className="about-hero-page section-shell" id="about-intro">
        <span className="section-scroll-anchor" data-scroll-anchor data-scroll-duration="2.15" aria-hidden="true" />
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
    <p className="about-name-caption">
      Software engineering graduate building full-stack web
      applications, landing pages, websites and analytics dashboards.
    </p>
    <p className="about-hero-note">
            <span>Scroll to explore</span>
          </p>
        </div>
      </section>

      <section className="about-story-page section-shell" id="about-story">
        <span className="section-scroll-anchor" data-scroll-anchor data-scroll-duration="2.15" aria-hidden="true" />
        <figure className="about-image-frame">
          <img
            src="/assets/about-portrait.png"
            alt="Portrait of Mohamed Fayas in front of digital interface screens"
          />
          
        </figure>

        <div className="about-profile-copy">
          <p className="about-profile-eyebrow">About</p>
          <h2 className="about-profile-title">
            <span className="about-profile-hi">Hi I'm</span>
            <span className="about-profile-name" data-typewriter-text="Mohamed Fayas">
              Mohamed Fayas
            </span>
          </h2>
          <p>
            I create full-stack web applications, landing pages, websites and
            analytics dashboards. I care about clean interfaces, reliable logic
            and data people can understand quickly.
          </p>
        </div>
      </section>

      <section className="about-education-page section-shell" id="about-education">
        <span className="section-scroll-anchor" data-scroll-anchor data-scroll-duration="2.15" aria-hidden="true" />
        <div className="about-education-panel">
          <div className="about-section-heading">
            <h2>Education</h2>
            <p>Academic base and practical learning behind the work.</p>
          </div>

          <div className="about-education-list" aria-label="Education">
            {educationRows.map(([period, title, description]) => (
              <article className="about-education-row" key={title}>
                <span>{period}</span>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="about-stack-page section-shell" id="about-stack">
        <div className="about-section-heading">
          <h2>Focus</h2>
          <p>What I want to create more of.</p>
        </div>

        <div className="about-focus-list" aria-label="Focus areas">
          {focusRows.map(([number, title, description]) => (
            <article className="about-focus-row" key={title}>
              <span>{number}</span>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>

        <div className="about-tech-zone">
          <span className="section-scroll-anchor" data-scroll-anchor data-scroll-duration="2.15" aria-hidden="true" />
          <div className="about-tech-layout">
            <div className="about-section-heading about-tech-heading">
              <h2>Tech Stack</h2>
              <p>The tools I use to shape interfaces, systems and dashboards.</p>
            </div>

            <div className="about-tech-grid" aria-label="Tech stack">
              {stackRows.map(([label, ...items]) => (
                <article className="about-tech-card" key={label}>
                  <span className="about-tech-index">{label.slice(0, 2).toUpperCase()}</span>
                  <h3>{label}</h3>
                  <div>
                    {items.map((item) => (
                      <span key={item}>{item}</span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
