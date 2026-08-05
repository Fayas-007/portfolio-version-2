import { useEffect, useState } from "react";

export function useActiveSection(sectionIds: string[]) {
  const sectionKey = sectionIds.join("|");
  const [activeSection, setActiveSection] = useState(sectionIds[0] ?? "");

  useEffect(() => {
    const ids = sectionKey.split("|").filter(Boolean);

    if (!ids.length) {
      setActiveSection("");
      return;
    }

    let frameId = 0;

    const updateActiveSection = () => {
      frameId = 0;

      const sections = ids
        .map((id) => document.getElementById(id))
        .filter(Boolean) as HTMLElement[];

      if (!sections.length) {
        return;
      }

      const earlyActivationY = Math.round(window.innerHeight * 0.3);
      const getActivationY = (sectionId: string) =>
        sectionId === "hero" || sectionId === "projects" ? 1 : earlyActivationY;
      let nextSection = sections[0].id;
      let nearestPassedSection = sections[0].id;
      let hasSectionAtActivationLine = false;

      sections.forEach((section) => {
        const rect = section.getBoundingClientRect();
        const activationY = getActivationY(section.id);

        if (rect.height <= 0) {
          return;
        }

        if (rect.top <= activationY) {
          nearestPassedSection = section.id;
        }

        if (rect.top <= activationY && rect.bottom > activationY) {
          nextSection = section.id;
          hasSectionAtActivationLine = true;
        }
      });

      setActiveSection((currentSection) => {
        const resolvedSection = hasSectionAtActivationLine ? nextSection : nearestPassedSection;
        return currentSection === resolvedSection ? currentSection : resolvedSection;
      });
    };

    const queueUpdate = () => {
      if (frameId) {
        return;
      }

      frameId = window.requestAnimationFrame(updateActiveSection);
    };

    queueUpdate();

    window.addEventListener("scroll", queueUpdate, { passive: true });
    window.addEventListener("resize", queueUpdate);
    window.addEventListener("orientationchange", queueUpdate);
    window.addEventListener("hashchange", queueUpdate);
    window.addEventListener("portfolio:navigate", queueUpdate);
    window.addEventListener("portfolio:scroll", queueUpdate);

    return () => {
      if (frameId) {
        window.cancelAnimationFrame(frameId);
      }

      window.removeEventListener("scroll", queueUpdate);
      window.removeEventListener("resize", queueUpdate);
      window.removeEventListener("orientationchange", queueUpdate);
      window.removeEventListener("hashchange", queueUpdate);
      window.removeEventListener("portfolio:navigate", queueUpdate);
      window.removeEventListener("portfolio:scroll", queueUpdate);
    };
  }, [sectionKey]);

  return activeSection;
}
