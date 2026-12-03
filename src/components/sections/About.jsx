import { ABOUT_CONTENT } from "../../data/about";
import { PROFILE } from "../../data/profile";
import { GlassCard } from "../ui/GlassCard";
import { Reveal } from "../ui/Reveal";
import { SectionHeader } from "../ui/SectionHeader";
import "./About.css";

/**
 * Asymmetric editorial About section: quiet academic marginalia on the left
 * paired with a single frosted-glass narrative card on the right.
 */
export function About() {
  return (
    <section id="about" className="section about" aria-labelledby="about-heading">
      <div className="container">
        <Reveal>
          <div className="about__layout">
            <div className="about__sidebar">
              <SectionHeader
                eyebrow={ABOUT_CONTENT.eyebrow}
                title={ABOUT_CONTENT.title}
                headingId="about-heading"
                className="about__header"
              />

              <dl className="about__meta">
                <div className="about__meta-item">
                  <dt className="about__meta-label">College</dt>
                  <dd className="about__meta-value">Kalinga Institute of Industrial Technology</dd>
                </div>
                <div className="about__meta-item">
                  <dt className="about__meta-label">Program</dt>
                  <dd className="about__meta-value">{PROFILE.degree}</dd>
                </div>
                <div className="about__meta-item">
                  <dt className="about__meta-label">Standing</dt>
                  <dd className="about__meta-value">Second Year Student</dd>
                </div>
                <div className="about__meta-item">
                  <dt className="about__meta-label">Focus</dt>
                  <dd className="about__meta-value">
                    Software Development &amp; Web Projects
                  </dd>
                </div>
              </dl>
            </div>

            <GlassCard padding="lg" className="about__story">
              <div className="about__prose">
                {ABOUT_CONTENT.paragraphs.map((paragraph, index) => (
                  <p key={index} className="about__paragraph">
                    {paragraph}
                  </p>
                ))}
              </div>
            </GlassCard>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
