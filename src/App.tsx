import { useEffect, useState } from "react";
import { BuildSystems } from "./components/BuildSystems";
import { Contact } from "./components/Contact";
import { CustomCursor } from "./components/CustomCursor";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { HomeCredentials } from "./components/HomeCredentials";
import { PageProgress } from "./components/PageProgress";
import { Projects } from "./components/Projects";
import { SmoothScroll } from "./components/SmoothScroll";
import { useActiveSection } from "./hooks/useActiveSection";
import { AboutTypography } from "./components/AboutTypography";

const homeSections = [
  { id: "hero", number: "00", label: "INDEX" },
  { id: "projects", number: "01", label: "PROJECTS" },
  { id: "focus", number: "02", label: "FOCUS" },
  { id: "about-stack", number: "03", label: "STACK" },
  { id: "about-story", number: "04", label: "ABOUT" },
  { id: "about-education", number: "05", label: "EDUCATION" },
  { id: "systems", number: "06", label: "PROCESS" },
  { id: "contact", number: "07", label: "CONTACT" }
];

const aboutSections = [
  { id: "about-intro", number: "00", label: "NAME" },
  { id: "about-story", number: "01", label: "ABOUT" },
  { id: "about-education", number: "02", label: "EDUCATION" },
  { id: "about-stack", number: "03", label: "STACK" },
  { id: "contact", number: "04", label: "CONTACT" }
];

export default function App() {
  const [, setLocationKey] = useState(() => `${window.location.pathname}${window.location.hash}`);
  const isAboutPage = window.location.pathname.replace(/\/$/, "") === "/about";
  const sections = isAboutPage ? aboutSections : homeSections;
  const activeSection = useActiveSection(sections.map((section) => section.id));

  useEffect(() => {
    const updateLocation = () => {
      setLocationKey(`${window.location.pathname}${window.location.hash}`);
    };

    window.addEventListener("popstate", updateLocation);
    window.addEventListener("portfolio:navigate", updateLocation);

    return () => {
      window.removeEventListener("popstate", updateLocation);
      window.removeEventListener("portfolio:navigate", updateLocation);
    };
  }, []);

  return (
    <SmoothScroll>
      <CustomCursor />
      <Header
        activeSection={activeSection}
        isAboutPage={isAboutPage}
      />
      <PageProgress sections={sections} activeSection={activeSection} />
      <main>
        {isAboutPage ? (
          <AboutTypography />
        ) : (
          <>
            <Hero />
            <Projects />
            <HomeCredentials />
            <BuildSystems />
          </>
        )}
        <Contact sectionNumber={isAboutPage ? "04" : "07"} />
        <Footer />
      </main>
    </SmoothScroll>
  );
}
