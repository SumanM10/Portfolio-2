import {
  Braces,
  Code2,
  Component,
  Layers,
  LayoutGrid,
  Palette,
  Shapes,
  Wrench,
  Zap,
} from "lucide-react";
import { SKILLS_CONTENT } from "../../data/skills";
import { Reveal } from "../ui/Reveal";
import { SectionHeader } from "../ui/SectionHeader";
import "./Skills.css";

const CATEGORY_ICONS = {
  code: Code2,
  layout: LayoutGrid,
  wrench: Wrench,
  layers: Layers,
};

const TECH_ICONS = {
  braces: Braces,
  component: Component,
  palette: Palette,
  zap: Zap,
  shapes: Shapes,
};

/**
 * Specification-style Skills section organized into clean hairline groups.
 */
export function Skills() {
  return (
    <section id="skills" className="section skills" aria-labelledby="skills-heading">
      <div className="container">
        <SectionHeader
          eyebrow={SKILLS_CONTENT.eyebrow}
          title={SKILLS_CONTENT.title}
          subtitle={SKILLS_CONTENT.subtitle}
          headingId="skills-heading"
        />

        <Reveal>
          <div className="skills__groups">
            {SKILLS_CONTENT.categories.map((category) => {
              const CategoryIcon = CATEGORY_ICONS[category.icon] ?? Code2;

              return (
                <div key={category.id} className="skills__group">
                  <div className="skills__group-label">
                    <CategoryIcon
                      size={16}
                      strokeWidth={1.75}
                      className="skills__group-icon"
                      aria-hidden="true"
                    />
                    <h3 className="skills__group-title">{category.title}</h3>
                  </div>

                  <ul className="skills__list">
                    {category.items.map((tech) => {
                      const TechIcon = TECH_ICONS[tech.icon] ?? Code2;

                      return (
                        <li key={tech.id}>
                          <div className="skill-card glass-surface--subtle">
                            <TechIcon
                              size={18}
                              strokeWidth={1.75}
                              className="skill-card__icon"
                              aria-hidden="true"
                            />
                            <div className="skill-card__info">
                              <span className="skill-card__name">
                                {tech.name}
                              </span>
                              <span className="skill-card__role">
                                {tech.role}
                              </span>
                            </div>
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
