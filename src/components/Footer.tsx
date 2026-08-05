import { useRef } from "react";
import { useGSAPContext } from "../hooks/useGSAPContext";

const marqueeWords = ["BUILD", "SHIP", "DESIGN", "ANALYZE", "ITERATE"];
const repeatedMarquee = [...marqueeWords, ...marqueeWords, ...marqueeWords];
const footerBrandItems = Array.from({ length: 10 }, (_, index) => index);

export function Footer() {
  const footerRef = useRef<HTMLElement>(null);

  useGSAPContext(footerRef, ({ gsap, reducedMotion }) => {
    if (reducedMotion) {
      gsap.set(".footer-inner, .footer-contact, .footer-link-column, .footer-brand-panel", {
        clearProps: "all",
        opacity: 1
      });
      return;
    }

    gsap.fromTo(
      ".footer-inner",
      { y: "14vh", scale: 0.98, opacity: 0.88 },
      {
        y: 0,
        scale: 1,
        opacity: 1,
        ease: "none",
        scrollTrigger: {
          trigger: footerRef.current,
          start: "top bottom",
          end: "top 16%",
          scrub: 1
        }
      }
    );

    gsap.from(".footer-contact, .footer-link-column", {
      y: 28,
      opacity: 0,
      stagger: 0.08,
      duration: 0.8,
      ease: "power3.out",
      scrollTrigger: {
        trigger: footerRef.current,
        start: "top 58%"
      }
    });

    gsap.from(".footer-brand-track span", {
      y: 24,
      opacity: 0,
      stagger: 0.045,
      duration: 0.65,
      ease: "power3.out",
      scrollTrigger: {
        trigger: ".footer-brand-strip",
        start: "top 92%",
        toggleActions: "restart none none reverse"
      }
    });
  });

  return (
    <footer className="site-footer" ref={footerRef}>
      <div className="footer-marquee" aria-hidden="true">
        <div className="footer-marquee-row">
          {repeatedMarquee.map((word, index) => (
            <span key={`top-${word}-${index}`}>
              {word}
              <i />
            </span>
          ))}
        </div>
        <div className="footer-marquee-row footer-marquee-row-reverse">
          {repeatedMarquee.map((word, index) => (
            <span key={`bottom-${word}-${index}`}>
              {word}
              <i />
            </span>
          ))}
        </div>
      </div>

      <div className="footer-cover">
        <div className="footer-inner">
          <section className="footer-contact" aria-label="Contact">
            <p>Hiring for a full-stack developer, React builder or dashboard-focused graduate?</p>
            <a href="mailto:fayasshibly007@gmail.com" data-cursor="OPEN">
              FAYASSHIBLY007@GMAIL.COM
            </a>
          </section>

          <div className="footer-link-grid">
            <nav className="footer-link-column" aria-label="Social links">
              <p>SOCIAL</p>
              <a href="https://www.linkedin.com/in/mohamed-fayas-23bba7334/" target="_blank" rel="noreferrer" data-cursor="OPEN">
                LINKEDIN <span aria-hidden="true">-&gt;</span>
              </a>
              <a href="https://github.com/Fayas-007" target="_blank" rel="noreferrer" data-cursor="OPEN">
                GITHUB <span aria-hidden="true">-&gt;</span>
              </a>
              <a href="mailto:fayasshibly007@gmail.com" data-cursor="OPEN">
                EMAIL <span aria-hidden="true">-&gt;</span>
              </a>
            </nav>

            <nav className="footer-link-column" aria-label="Footer navigation">
              <p>NAVIGATION</p>
              <a href="/" data-cursor="OPEN">START</a>
              <a href="/#projects" data-cursor="OPEN">PROJECTS</a>
              <a href="/#about-stack" data-cursor="OPEN">TECH STACK</a>
              <a href="/#about-story" data-cursor="OPEN">ABOUT</a>
              <a href="/#systems" data-cursor="OPEN">PROCESS</a>
            </nav>

            <div className="footer-link-column footer-note">
              <p>STATUS</p>
              <strong>Open to developer opportunities.</strong>
              <span>Full-stack web apps, portfolio systems, Power BI dashboards and polished React interfaces.</span>
            </div>
          </div>

          <div className="footer-bottom">
            <span>MOHAMED FAYAS</span>
            <span>FULL-STACK DEVELOPER / POWER BI ANALYST</span>
            <span>SRI LANKA</span>
            <span>(C) 2026</span>
          </div>
        </div>
      </div>

      <div className="footer-brand-strip" aria-hidden="true">
        <div className="footer-brand-panel">
          <div className="footer-brand-track">
            {footerBrandItems.map((item) => (
              <span key={item}>
                FAYAS<sup>TM</sup>
                <b aria-hidden="true">-</b>
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
