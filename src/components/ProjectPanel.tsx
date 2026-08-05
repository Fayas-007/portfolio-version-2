import type { Project } from "../data/projects";

type ProjectPanelProps = {
  project: Project;
  isActive: boolean;
};

export function ProjectPanel({ project, isActive }: ProjectPanelProps) {
  const previewSrc = isActive ? project.previewSrc : project.posterSrc ?? project.previewSrc;
  const isVideoPreview = /\.(mp4|webm|ogg)$/i.test(project.previewSrc);
  const projectLinks = [
    project.githubHref
      ? {
          href: project.githubHref,
          label: project.githubLabel ?? "GitHub",
          cursor: "GITHUB",
          kind: "github",
          isPrimary: false
        }
      : null,
    project.demoHref
      ? {
          href: project.demoHref,
          label: project.demoLabel ?? "Live Demo",
          cursor: "DEMO",
          kind: "demo",
          isPrimary: true
        }
      : null
  ].filter(Boolean) as Array<{
    href: string;
    label: string;
    cursor: string;
    kind: "github" | "demo";
    isPrimary: boolean;
  }>;

  return (
    <article className={`project-panel project-${project.theme}`} data-cursor="VIEW" data-active={isActive}>
      <div className="project-visual">
        {isVideoPreview ? (
          <video
            className="project-preview"
            poster={project.posterSrc}
            preload={isActive ? "auto" : "none"}
            autoPlay={isActive}
            muted
            loop
            playsInline
            aria-label={project.previewAlt}
            key={`${project.index}-${isActive ? "active" : "idle"}`}
          >
            {isActive ? <source src={project.previewSrc} /> : null}
          </video>
        ) : (
          <img
            className="project-preview"
            src={previewSrc}
            alt={project.previewAlt}
            loading={isActive ? "eager" : "lazy"}
          />
        )}
        <div className="project-preview-vignette" aria-hidden="true" />
        <div className="project-preview-frame" aria-hidden="true" />
      </div>

      <div className="project-content">
        <div className="visual-mark" aria-hidden="true">
          {project.index}
        </div>

        <div className="project-topline">
          <span>{project.category}</span>
          <span>//{project.year}</span>
        </div>

        <div className="project-title-row">
          <span>{project.index}</span>
          <h3>{project.title}</h3>
        </div>

        <div className="project-details">
          <p>{project.description}</p>
          <p className="project-proof">{project.proof}</p>
          <div className="project-tech-list">
            {project.technologies.map((technology) => (
              <span key={technology}>{technology}</span>
            ))}
          </div>
          {projectLinks.length > 0 ? (
            <div className="project-actions" aria-label={`${project.title} links`}>
              {projectLinks.map((link) => {
                const isExternal = link.href.startsWith("http");

                return (
                  <a
                    className={`project-action project-action-${link.kind}${link.isPrimary ? " project-action-primary" : ""}`}
                    href={link.href}
                    target={isExternal ? "_blank" : undefined}
                    rel={isExternal ? "noreferrer" : undefined}
                    data-cursor={link.cursor}
                    key={`${project.index}-${link.label}`}
                  >
                    {link.kind === "github" ? (
                      <svg className="project-action-icon" viewBox="0 0 16 16" aria-hidden="true" focusable="false">
                        <path
                          fill="currentColor"
                          d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82A7.65 7.65 0 0 1 8 3.86c.68 0 1.36.09 1.99.27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z"
                        />
                      </svg>
                    ) : null}
                    {link.label}
                  </a>
                );
              })}
            </div>
          ) : null}
        </div>
      </div>
    </article>
  );
}
