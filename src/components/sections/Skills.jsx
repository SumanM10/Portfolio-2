import { FaCode, FaJava } from "react-icons/fa";
import {
  SiC,
  SiCss,
  SiExpress,
  SiHtml5,
  SiJavascript,
  SiJquery,
  SiMongodb,
  SiMysql,
  SiNodedotjs,
  SiPython,
  SiReact,
} from "react-icons/si";
import { SKILLS_CONTENT } from "../../data/skills";
import { Reveal } from "../ui/Reveal";
import { SectionHeader } from "../ui/SectionHeader";
import "./Skills.css";

const TECH_ICONS = {
  c: SiC,
  java: FaJava,
  python: SiPython,
  javascript: SiJavascript,
  html: SiHtml5,
  css: SiCss,
  react: SiReact,
  jquery: SiJquery,
  nodejs: SiNodedotjs,
  expressjs: SiExpress,
  mysql: SiMysql,
  mongodb: SiMongodb,
};

/**
 * Unified Skills section displaying confirmed technologies with brand icons.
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
          <ul className="skills__grid">
            {SKILLS_CONTENT.items.map((tech) => {
              const TechIcon = TECH_ICONS[tech.icon] ?? FaCode;

              return (
                <li key={tech.id} className="skills__item">
                  <div
                    className="skill-card glass-surface--subtle"
                    style={{ "--skill-color": tech.color }}
                  >
                    <TechIcon
                      size={18}
                      className="skill-card__icon"
                      aria-hidden="true"
                    />
                    <div className="skill-card__info">
                      <span className="skill-card__name">{tech.name}</span>
                      <span className="skill-card__tag">{tech.tag}</span>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
