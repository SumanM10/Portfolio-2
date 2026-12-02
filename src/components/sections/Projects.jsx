import { ArrowUpRight, ExternalLink, Github } from "lucide-react";
import { PROJECTS, PROJECTS_CONTENT } from "../../data/projects";
import { cn } from "../../utils/cn";
import { Badge } from "../ui/Badge";
import { Button } from "../ui/Button";
import { GlassCard } from "../ui/GlassCard";
import { Reveal } from "../ui/Reveal";
import { SectionHeader } from "../ui/SectionHeader";
import "./Projects.css";

/**
 * Projects showcase with large glass visual cards and conditional demo links.
 */
export function Projects() {
  const hasProjects = PROJECTS.length > 0;

  return (
    <section
      id="projects"
      className="section projects"
      aria-labelledby="projects-heading"
    >
      <div className="container">
        <SectionHeader
          eyebrow={PROJECTS_CONTENT.eyebrow}
          title={PROJECTS_CONTENT.title}
          subtitle={PROJECTS_CONTENT.subtitle}
          headingId="projects-heading"
        />

        {hasProjects ? (
          <Reveal>
            <div
              className={cn(
                "projects__grid",
                PROJECTS.length === 1 && "projects__grid--single"
              )}
            >
              {PROJECTS.map((project) => {
                const hasLiveDemo =
                  typeof project.liveUrl === "string" &&
                  project.liveUrl.trim().length > 0;
                const hasGithub =
                  typeof project.githubUrl === "string" &&
                  project.githubUrl.trim().length > 0;

                return (
                  <GlassCard
                    key={project.id}
                    as="article"
                    interactive
                    padding="none"
                    className="project-card"
                  >
                    {project.screenshot && (
                      <div className="project-card__media-frame">
                        <div className="project-card__media">
                          <img
                            src={project.screenshot}
                            alt={
                              project.screenshotAlt ||
                              `Screenshot of ${project.name}`
                            }
                            className="project-card__image"
                            loading="lazy"
                            decoding="async"
                          />
                          <div
                            className="project-card__media-scrim"
                            aria-hidden="true"
                          />
                        </div>
                      </div>
                    )}

                    <div className="project-card__body">
                      <div className="project-card__header">
                        <h3 className="project-card__title">{project.name}</h3>
                        <p className="project-card__desc">
                          {project.description}
                        </p>
                      </div>

                      {Array.isArray(project.technologies) &&
                        project.technologies.length > 0 && (
                          <ul
                            className="project-card__tech"
                            aria-label={`Technologies used in ${project.name}`}
                          >
                            {project.technologies.map((tech) => (
                              <li key={tech}>
                                <Badge>{tech}</Badge>
                              </li>
                            ))}
                          </ul>
                        )}

                      {(hasGithub || hasLiveDemo) && (
                        <div className="project-card__actions">
                          {hasGithub && (
                            <Button
                              variant="glass"
                              size="sm"
                              href={project.githubUrl}
                              external
                              iconLeft={<Github size={16} strokeWidth={1.75} />}
                              iconRight={
                                <ArrowUpRight size={14} strokeWidth={1.75} />
                              }
                            >
                              GitHub
                            </Button>
                          )}

                          {hasLiveDemo && (
                            <Button
                              variant="primary"
                              size="sm"
                              href={project.liveUrl}
                              external
                              iconRight={
                                <ExternalLink size={14} strokeWidth={1.75} />
                              }
                            >
                              Live Demo
                            </Button>
                          )}
                        </div>
                      )}
                    </div>
                  </GlassCard>
                );
              })}
            </div>
          </Reveal>
        ) : (
          <Reveal>
            <GlassCard padding="lg" className="projects__empty">
              <h3 className="projects__empty-title">
                {PROJECTS_CONTENT.emptyTitle}
              </h3>
              <p className="projects__empty-desc">
                {PROJECTS_CONTENT.emptyDescription}
              </p>
            </GlassCard>
          </Reveal>
        )}
      </div>
    </section>
  );
}
