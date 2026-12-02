import { ArrowRight, Mail } from "lucide-react";
import { PROFILE } from "../../data/profile";
import { Button } from "../ui/Button";
import { GlassCard } from "../ui/GlassCard";
import { SocialLinks } from "../ui/SocialLinks";
import "./Hero.css";

/**
 * Editorial dark-glass hero introducing Suman Mahapatra.
 */
export function Hero() {
  return (
    <section id="home" className="hero" aria-labelledby="hero-heading">
      <div className="container hero__container">
        <div className="hero__content">
          <p className="text-eyebrow hero__eyebrow">{PROFILE.eyebrow}</p>

          <h1 id="hero-heading" className="hero__title">
            {PROFILE.headline}
          </h1>

          <p className="hero__subheadline">
            Focused on{" "}
            <span className="hero__highlight">software development</span> and
            practical projects.
          </p>

          <p className="hero__description">{PROFILE.description}</p>

          <div className="hero__actions">
            <Button
              variant="primary"
              size="lg"
              href="#projects"
              iconRight={<ArrowRight size={17} />}
            >
              View Projects
            </Button>

            <Button
              variant="glass"
              size="lg"
              href="#contact"
              iconLeft={<Mail size={16} />}
            >
              Contact Me
            </Button>
          </div>

          <div className="hero__socials">
            <SocialLinks />
          </div>
        </div>

        <div className="hero__media">
          <GlassCard variant="elevated" padding="sm" className="hero__frame">
            <div className="hero__portrait-wrap">
              <img
                src={PROFILE.portrait.src}
                alt={PROFILE.portrait.alt}
                className="hero__portrait"
                decoding="async"
                fetchPriority="high"
              />
              <div className="hero__portrait-scrim" aria-hidden="true" />
            </div>

            <div className="hero__frame-caption">
              <span className="hero__caption-name">{PROFILE.name}</span>
              <span className="hero__caption-role">{PROFILE.degree}</span>
            </div>
          </GlassCard>
        </div>
      </div>
    </section>
  );
}
