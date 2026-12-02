import { Calendar } from "lucide-react";
import { EXPERIENCE_CONTENT, EXPERIENCE_ITEMS } from "../../data/experience";
import { Badge } from "../ui/Badge";
import { GlassCard } from "../ui/GlassCard";
import { Reveal } from "../ui/Reveal";
import { SectionHeader } from "../ui/SectionHeader";
import "./Experience.css";

/**
 * Experience & Achievements vertical timeline.
 */
export function Experience() {
  const hasEntries = EXPERIENCE_ITEMS.length > 0;

  return (
    <section
      id="experience"
      className="section experience"
      aria-labelledby="experience-heading"
    >
      <div className="container">
        <SectionHeader
          eyebrow={EXPERIENCE_CONTENT.eyebrow}
          title={EXPERIENCE_CONTENT.title}
          subtitle={EXPERIENCE_CONTENT.subtitle}
          headingId="experience-heading"
        />

        {hasEntries ? (
          <ol
            className="timeline"
            aria-label="Experience and achievements timeline"
          >
            {EXPERIENCE_ITEMS.map((item) => (
              <li key={item.id} className="timeline__item">
                <span className="timeline__marker" aria-hidden="true" />

                <Reveal>
                  <GlassCard interactive padding="lg" className="timeline-card">
                    <div className="timeline-card__top">
                      <div className="timeline-card__heading">
                        <h3 className="timeline-card__title">{item.title}</h3>
                        <p className="timeline-card__org">{item.organisation}</p>
                      </div>

                      <div className="timeline-card__meta">
                        {item.category && <Badge>{item.category}</Badge>}
                        <span className="timeline-card__date">
                          <Calendar size={13} aria-hidden="true" />
                          <span>{item.date}</span>
                        </span>
                      </div>
                    </div>

                    <p className="timeline-card__desc">{item.description}</p>
                  </GlassCard>
                </Reveal>
              </li>
            ))}
          </ol>
        ) : (
          <Reveal>
            <div className="experience__empty glass-surface--subtle">
              <h3 className="experience__empty-title">
                {EXPERIENCE_CONTENT.emptyTitle}
              </h3>
              <p className="experience__empty-desc">
                {EXPERIENCE_CONTENT.emptyDescription}
              </p>
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}
