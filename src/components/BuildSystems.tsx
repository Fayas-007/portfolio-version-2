import { useRef } from "react";
import { useGSAPContext } from "../hooks/useGSAPContext";

const processSteps = [
  {
    number: "01",
    label: "01_DISCOVER_",
    title: "RESEARCH & MAP",
    description:
      "I break down the user, workflow and business goal before touching the interface."
  },
  {
    number: "02",
    label: "02_ARCHITECT_",
    title: "SHAPE THE SYSTEM",
    description:
      "I plan screens, data flow, APIs and states so the product has a strong structure."
  },
  {
    number: "03",
    label: "03_BUILD_",
    title: "DEVELOP THE PRODUCT",
    description:
      "I build the React UI, connect the logic and keep interactions responsive and clear."
  },
  {
    number: "04",
    label: "04_REFINE_",
    title: "TEST & POLISH",
    description:
      "I test the flow, improve weak points and prepare the product for real use."
  }
];

export function BuildSystems() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAPContext(sectionRef, ({ gsap, ScrollTrigger, reducedMotion }) => {
    const stages = gsap.utils.toArray<HTMLElement>(".process-stage");
    const numbers = gsap.utils.toArray<HTMLElement>(".process-index-number");
    const nodes = gsap.utils.toArray<HTMLElement>(".process-node");
    const content = gsap.utils.toArray<HTMLElement>(".process-stage-content");

    const activateStage = (activeIndex: number) => {
      stages.forEach((stage, index) => {
        stage.classList.toggle("is-active", index === activeIndex);
        stage.classList.toggle("is-past", index < activeIndex);
      });

      numbers.forEach((number, index) => {
        number.classList.toggle("is-active", index === activeIndex);
        number.classList.toggle("is-past", index < activeIndex);
      });
    };

    if (reducedMotion) {
      gsap.set(
        ".process-heading, .process-copy, .process-trail-line, .process-stage-content, .process-node",
        {
          clearProps: "all",
          opacity: 1
        }
      );
      activateStage(0);
      return;
    }

    activateStage(0);
    gsap.set(".process-heading .section-kicker, .process-heading h2", {
      yPercent: 100,
      opacity: 0
    });
    gsap.set(".process-copy", { y: 28, opacity: 0 });
    gsap.set(".process-trail-line", { scaleY: 0, transformOrigin: "top center" });
    gsap.set(content, { x: 24, opacity: 0 });
    gsap.set(nodes, { scale: 0.78, opacity: 0.4 });

    const timeline = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 86%",
        end: "bottom 32%",
        toggleActions: "restart none none reset",
        onLeaveBack: () => activateStage(0)
      }
    });

    timeline
      .to(
        ".process-heading .section-kicker, .process-heading h2",
        {
          yPercent: 0,
          opacity: 1,
          stagger: 0.055,
          duration: 0.7,
          ease: "power3.out"
        },
        0.03
      )
      .to(
        ".process-copy",
        {
          y: 0,
          opacity: 1,
          duration: 0.55,
          ease: "power2.out"
        },
        0.18
      )
      .to(".process-trail-line", { scaleY: 1, duration: 1.12, ease: "power2.inOut" }, 0.2);

    stages.forEach((stage, index) => {
      const at = 0.38 + index * 0.23;

      timeline
        .add(() => activateStage(index), at)
        .to(nodes[index], { scale: 1, opacity: 1, duration: 0.2, ease: "back.out(2.4)" }, at)
        .to(nodes[index], { scale: 1.14, duration: 0.11, ease: "power1.out", yoyo: true, repeat: 1 }, at + 0.1)
        .to(content[index], { x: 0, opacity: 1, duration: 0.4, ease: "power3.out" }, at + 0.05);
    });

    ScrollTrigger.refresh();
  });

  return (
    <section className="systems-section" id="systems" ref={sectionRef}>
      <span className="section-scroll-anchor" data-scroll-anchor data-scroll-duration="2.15" aria-hidden="true" />
      <div className="systems-pin">
        <div className="process-motion-frame" aria-live="polite">
          <div className="process-left">
            <header className="process-heading">
              <h2>WORK PROCESS</h2>
            </header>

            <div className="process-accent-line" aria-hidden="true" />

            <div className="process-copy">
              <p>
                A focused workflow for turning ideas into functional,
                understandable digital products.
              </p>
            </div>
          </div>

          <div className="process-number-column" aria-hidden="true">
            {processSteps.map((step) => (
              <span className="process-index-number" key={step.number}>
                {step.number}
              </span>
            ))}
          </div>

          <div className="process-trail">
            <div className="process-trail-line" aria-hidden="true" />

            {processSteps.map((step) => (
              <article className="process-stage" key={step.number}>
                <span className="process-node" aria-hidden="true" />
                <span className="process-connector" aria-hidden="true" />
                <div className="process-stage-content">
                  <span className="process-mobile-number">{step.number}</span>
                  <p className="process-label">{step.label}</p>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
