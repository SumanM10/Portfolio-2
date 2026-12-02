import {
  ArrowRight,
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
} from "lucide-react";
import { PROFILE } from "../../data/profile";
import { Button } from "../ui/Button";
import { GlassCard } from "../ui/GlassCard";
import "./Hero.css";

/**
 * Editorial dark-glass hero introducing Suman Mahapatra.
 */
export function Hero() {
  const { github, linkedin } = PROFILE.socials;

  return (
    <section id="home" className="hero" aria-labelledby="hero-heading">
      <div className="container hero__container">
        <div className="hero__content">
          <p className="text-eyebrow hero__eyebrow">{PROFILE.eyebrow}</p>

          <h1 id="hero-heading" className="hero__title">
            {PROFILE.headline}
          </h1>

          <p className="hero__subheadline">{PROFILE.subheadline}</p>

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

          <div className="hero__socials" aria-label="Social profiles">
            <a
              href={github.href}
              target="_blank"
              rel="noopener noreferrer"
              className="hero__social-link"
            >
              <Github size={16} aria-hidden="true" />
              <span>{github.label}</span>
              <ArrowUpRight size={14} className="hero__social-arrow" aria-hidden="true" />
            </a>

            <span className="hero__social-sep" aria-hidden="true" />

            <a
              href={linkedin.href}
              target="_blank"
              rel="noopener noreferrer"
              className="hero__social-link"
            >
              <Linkedin size={16} aria-hidden="true" />
              <span>{linkedin.label}</span>
              <ArrowUpRight size={14} className="hero__social-arrow" aria-hidden="true" />
            </a>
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
