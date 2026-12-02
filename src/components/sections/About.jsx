import { ABOUT_CONTENT } from "../../data/about";
import { PROFILE } from "../../data/profile";
import { GlassCard } from "../ui/GlassCard";
import { SectionHeader } from "../ui/SectionHeader";
import "./About.css";

/**
 * Editorial About section pairing open-canvas prose with a structured focus index.
 */
export function About() {
  return (
    <section id="about" className="section about" aria-labelledby="about-heading">
      <div className="container">
        <SectionHeader
          eyebrow={ABOUT_CONTENT.eyebrow}
          title={ABOUT_CONTENT.title}
          headingId="about-heading"
        />

        <div className="about__layout">
          {/* Frosted Glass Editorial Prose */}
          <GlassCard padding="lg" className="about__story">
            <div className="about__prose">
              {ABOUT_CONTENT.paragraphs.map((paragraph, index) => (
                <p key={index} className="about__paragraph">
                  {paragraph}
                </p>
              ))}
            </div>

            <dl className="about__meta">
              <div className="about__meta-item">
                <dt className="about__meta-label">Program</dt>
                <dd className="about__meta-value">{PROFILE.degree}</dd>
              </div>
              <div className="about__meta-item">
                <dt className="about__meta-label">Standing</dt>
                <dd className="about__meta-value">{PROFILE.year}</dd>
              </div>
            </dl>
          </GlassCard>

          {/* Single Hairline-Divided Glass Index */}
          <GlassCard padding="lg" className="about__pillars-card">
            <ol className="about__pillars">
              {ABOUT_CONTENT.highlights.map((item) => (
                <li key={item.id} className="about__pillar">
                  <span className="about__pillar-index text-mono">
                    {item.label}
                  </span>
                  <div className="about__pillar-body">
                    <h3 className="about__pillar-title">{item.title}</h3>
                    <p className="about__pillar-desc">{item.description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </GlassCard>
        </div>
      </div>
    </section>
  );
}
