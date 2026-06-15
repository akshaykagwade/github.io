import { projects } from "../data.js";
import Reveal from "./Reveal.jsx";
import SectionHeading from "./SectionHeading.jsx";
import Tags from "./Tags.jsx";

export default function Projects() {
  return (
    <section className="section" id="projects">
      <div className="container">
        <Reveal>
          <SectionHeading eyebrow="Projects & Leadership" title="Selected initiatives with measurable outcomes." />
        </Reveal>
        <div className="project-grid">
          {projects.map((project, index) => (
            <Reveal as="article" className="project" delay={index * 90} key={project.title}>
              <div className="project-kicker">{project.kicker}</div>
              <h3>{project.title}</h3>
              <ul>
                {project.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              <Tags tags={project.tags} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
