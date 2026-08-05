import { useRef, useState } from "react";
import { projects } from "../data/projects";
import { useGSAPContext } from "../hooks/useGSAPContext";
import { ProjectPanel } from "./ProjectPanel";

export function Projects() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeProject, setActiveProject] = useState(0);

  useGSAPContext(sectionRef, ({ gsap, ScrollTrigger, reducedMotion }) => {
    const section = sectionRef.current;

    if (!section) {
      return;
    }

    if (reducedMotion) {
      gsap.set(".projects-flow-frame, .projects-heading, .projects-stack, .project-panel", {
        clearProps: "all",
        opacity: 1,
        y: 0,
        yPercent: 0,
        scale: 1
      });
      return;
    }

    const createProjectsTimeline = (isCompactLayout: boolean) => {
      const flowFrame = section.querySelector<HTMLElement>(".projects-flow-frame");
      const heading = section.querySelector<HTMLElement>(".projects-heading");
      const stack = section.querySelector<HTMLElement>(".projects-stack");
      const pin = section.querySelector<HTMLElement>(".projects-pin");
      const panels = Array.from(section.querySelectorAll<HTMLElement>(".project-panel"));

      if (!flowFrame || !heading || !stack || !pin || panels.length === 0) {
        return;
      }

      const panelStep = isCompactLayout ? 1.42 : 1.74;
      const panelEntryDuration = isCompactLayout ? 1.22 : 1.62;
      const panelSettleDuration = isCompactLayout ? 1.28 : 1.72;
      const flowFrameStartY = isCompactLayout ? 52 : 84;
      const flowCoverHeight = isCompactLayout ? "32svh" : "18vh";

      gsap.set(flowFrame, {
        "--projects-cover-height": "0px",
        yPercent: flowFrameStartY
      });
      gsap.set(panels, {
        yPercent: 106,
        scale: 0.985,
        opacity: 1,
        filter: "brightness(0.94) saturate(0.94)"
      });
      gsap.set(panels[0], {
        yPercent: 0,
        scale: 1,
        filter: "brightness(1) saturate(1)"
      });

      const coverTween = isCompactLayout
        ? gsap.to(flowFrame, {
            "--projects-cover-height": flowCoverHeight,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top 48%",
              end: "top top",
              scrub: 0.7,
              invalidateOnRefresh: true
            }
          })
        : null;

      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: `+=${panels.length * (isCompactLayout ? 118 : 150) + (isCompactLayout ? 92 : 115)}%`,
          pin,
          scrub: isCompactLayout ? 1.65 : 2.55,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const projectProgress = Math.max(0, Math.min(1, (self.progress - 0.13) / 0.82));
            const next = Math.min(
              panels.length - 1,
              Math.max(0, Math.round(projectProgress * (panels.length - 1)))
            );
            setActiveProject(next);
          }
        }
      });

      timeline
        .to(
          flowFrame,
          {
            yPercent: 0,
            duration: isCompactLayout ? 1.02 : 1.28,
            ease: "power2.out"
          },
          0
        )
        .to(
          flowFrame,
          {
            "--projects-cover-height": flowCoverHeight,
            duration: isCompactLayout ? 0.44 : 0.54,
            ease: "none"
          },
          isCompactLayout ? 0.42 : 0.52
        )
        .to(
          heading,
          {
            y: isCompactLayout ? "-2vh" : "-5vh",
            scale: 0.985,
            opacity: 0.92,
            duration: 1.82,
            ease: "power2.inOut"
          },
          0.28
        )
        .to(
          stack,
          {
            y: 0,
            duration: 1.55,
            ease: "power2.out"
          },
          0.28
        );

      panels.forEach((panel, index) => {
        const at = index === 0 ? 0.08 : 1.06 + (index - 1) * panelStep;
        timeline.to(
          panel,
          {
            yPercent: 0,
            scale: 1,
            filter: "brightness(1) saturate(1)",
            duration: panelEntryDuration,
            ease: "power2.out"
          },
          at
        );

        if (index > 0) {
          timeline.to(
            panels[index - 1],
            {
              scale: 0.965,
              yPercent: -1.8,
              filter: "brightness(0.68) saturate(0.88)",
              duration: panelSettleDuration,
              ease: "power2.inOut"
            },
            at + 0.32
          );
        }
      });

      timeline.to(flowFrame, { yPercent: 0, duration: 0.8, ease: "none" }, "+=0.2");

      return () => {
        coverTween?.scrollTrigger?.kill();
        coverTween?.kill();
        timeline.scrollTrigger?.kill();
        timeline.kill();
      };
    };

    const media = gsap.matchMedia();

    media.add("(max-width: 900px)", () => createProjectsTimeline(true));
    media.add("(min-width: 901px)", () => createProjectsTimeline(false));

    ScrollTrigger.refresh();

    return () => {
      media.revert();
    };
  });

  return (
    <section className="projects-section" id="projects" ref={sectionRef}>
      <span className="projects-anchor" data-scroll-anchor data-scroll-duration="2.15" aria-hidden="true" />
      <div className="projects-pin">
        <div className="projects-flow-frame">
          <div className="projects-heading">
            <h2>PROJECTS</h2>
          </div>

          <div className="projects-stack">
            {projects.map((project, index) => (
              <ProjectPanel project={project} isActive={index === activeProject} key={project.index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
