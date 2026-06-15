import { skillGroups } from "../data.js";
import Reveal from "./Reveal.jsx";
import SectionHeading from "./SectionHeading.jsx";

export default function Skills() {
  return (
    <section className="section" id="skills">
      <div className="container">
        <Reveal>
          <SectionHeading eyebrow="Skills" title="Technical stack and working strengths.">
            The skill levels are portfolio-style indicators based on the depth and frequency reflected in my project work.
          </SectionHeading>
        </Reveal>
        <div className="skills-grid">
          {skillGroups.map((group, groupIndex) => (
            <Reveal className="skill-group" delay={groupIndex * 90} key={group.title}>
              <h3>{group.title}</h3>
              <p>{group.caption}</p>
              {group.skills.map(([name, value]) => (
                <div className="skill" key={name}>
                  <div className="skill-top">
                    <span>{name}</span>
                    <span>{value}%</span>
                  </div>
                  <div className="bar">
                    <span style={{ "--level": `${value}%` }}></span>
                  </div>
                </div>
              ))}
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
