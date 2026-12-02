import { ArrowRight, Mail } from "lucide-react";
import { PROFILE } from "../../data/profile";
import { Button } from "../ui/Button";
import { GlassCard } from "../ui/GlassCard";
import { SocialLinks } from "../ui/SocialLinks";
import "./Hero.css";

/**
 * Art-directed flagship Hero introducing Suman Mahapatra.
 */
export function Hero() {
  return (
    <section id="home" className="hero" aria-labelledby="hero-heading">
      <div className="container hero__container">
        <div className="hero__content">
          <p className="text-eyebrow hero__eyebrow">
            <span className="hero__eyebrow-rule" aria-hidden="true" />
            <span>{PROFILE.eyebrow}</span>
          </p>

          <h1 id="hero-heading" className="hero__title">
            {PROFILE.headline}
          </h1>

          <p className="hero__subheadline">{PROFILE.subheadline}</p>

          <p className="hero__description">{PROFILE.description}</p>

          <div className="hero__cta-group">
            <div className="hero__actions">
              <Button
                variant="primary"
                size="lg"
                href="#projects"
                iconRight={<ArrowRight size={16} strokeWidth={1.75} />}
              >
                View Projects
              </Button>

              <Button
                variant="glass"
                size="lg"
                href="#contact"
                iconLeft={<Mail size={16} strokeWidth={1.75} />}
              >
                Contact Me
              </Button>
            </div>

            <div className="hero__socials">
              <SocialLinks size="sm" platforms={["github", "linkedin"]} />
            </div>
          </div>
        </div>

        <div className="hero__media">
          <div className="hero__stage">
            <div className="hero__stage-plate" aria-hidden="true" />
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
            </GlassCard>
          </div>
        </div>
      </div>
    </section>
  );
}
