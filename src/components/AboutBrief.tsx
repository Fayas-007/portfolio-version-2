import { useRef } from "react";
import { useGSAPContext } from "../hooks/useGSAPContext";

const briefStats = [
  ["Graduate", "Software engineering"],
  ["Builds", "Apps, sites, dashboards"],
  ["Stack", "React to analytics"]
];

const focusCards = [
  {
    index: "01",
    title: "Web Products",
    description: "Responsive interfaces with clear data flow and dependable back-end logic.",
    tags: ["React", "Node", "REST"]
  },
  {
    index: "02",
    title: "Business Sites",
    description: "Landing pages and portfolio experiences shaped around clarity and conversion.",
    tags: ["UI", "Motion", "SEO"]
  },
  {
    index: "03",
    title: "Data Views",
    description: "Dashboards and reports that turn raw information into decisions people can use.",
    tags: ["Power BI", "SQL", "R"]
  }
];

export function AboutBrief() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAPContext(sectionRef, ({ gsap, reducedMotion }) => {
    const revealTargets =
      ".aboutBrief__meta, .aboutBrief__headline > span, .aboutBrief__panel, .aboutBrief__portraitWrap";

    if (reducedMotion) {
      gsap.set(revealTargets, {
        clearProps: "all",
        opacity: 1
      });
      return;
    }

    gsap.fromTo(
      revealTargets,
      { y: 28, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        stagger: 0.07,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 72%"
        }
      }
    );
  });

  return (
    <section className="aboutBrief" id="about-brief" ref={sectionRef}>
      <div className="aboutBrief__main">
        <div className="aboutBrief__meta">
          <p className="aboutBrief__kicker">
            <span>03</span> / ABOUT
          </p>
        </div>
        <div className="aboutBrief__rule" aria-hidden="true" />

        <div className="aboutBrief__layout">
          <h2
            className="aboutBrief__headline"
            aria-label="A bit about the person behind the work."
          >
            <span>A BIT</span>
            <span>ABOUT THE</span>
            <span>PERSON</span>
            <span>BEHIND THE</span>
            <span>
              WORK<span className="aboutBrief__period">.</span>
            </span>
          </h2>

          <div className="aboutBrief__panel">
            <article className="aboutBrief__leadCard">
              <span className="aboutBrief__cardIndex">MOHAMED FAYAS</span>
              <h3>Software Engineering Graduate</h3>
              <p>
                I build full-stack web applications, landing pages, websites and
                analytics dashboards with a focus on clean interfaces, useful data
                and logic that holds together under real use.
              </p>

              <div className="aboutBrief__stats" aria-label="Brief profile">
                {briefStats.map(([value, label]) => (
                  <div className="aboutBrief__stat" key={value}>
                    <strong>{value}</strong>
                    <span>{label}</span>
                  </div>
                ))}
              </div>

              <a className="aboutBrief__cta" href="/about" data-cursor="OPEN">
                <span className="aboutBrief__ctaText">MORE ABOUT ME</span>
                <span className="aboutBrief__ctaArrow" aria-hidden="true">
                  &rarr;
                </span>
              </a>
            </article>

            <div className="aboutBrief__skills" aria-label="About focus areas">
              {focusCards.map((card) => (
                <article className="aboutBrief__skillCard" key={card.title}>
                  <span className="aboutBrief__cardIndex">{card.index}</span>
                  <h3>{card.title}</h3>
                  <p>{card.description}</p>
                  <div>
                    {card.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>

        <figure className="aboutBrief__portraitWrap" aria-hidden="true">
          <img
            className="aboutBrief__portrait"
            src="/assets/about-portrait.png"
            alt=""
          />
        </figure>
      </div>
    </section>
  );
}
