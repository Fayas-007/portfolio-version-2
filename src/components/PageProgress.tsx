type ProgressSection = {
  id: string;
  number: string;
  label: string;
};

type PageProgressProps = {
  sections: ProgressSection[];
  activeSection: string;
};

export function PageProgress({ sections, activeSection }: PageProgressProps) {
  const currentPath = window.location.pathname || "/";

  return (
    <aside className="page-progress" aria-label="Page progress">
      {sections.map((section, index) => (
        <a
          href={index === 0 ? currentPath : `#${section.id}`}
          key={section.id}
          aria-label={section.label}
          aria-current={section.id === activeSection ? "location" : undefined}
          data-active={section.id === activeSection}
          data-cursor={section.label}
        >
          {section.number}
        </a>
      ))}
    </aside>
  );
}
