import { education } from "../data.js";
import Reveal from "./Reveal.jsx";
import SectionHeading from "./SectionHeading.jsx";

export default function Education() {
  return (
    <section className="section" id="education">
      <div className="container">
        <Reveal>
          <SectionHeading eyebrow="Education" title="Academic foundation." />
        </Reveal>
        <div className="education-grid">
          {education.map((item, index) => (
            <Reveal as="article" className="edu" delay={index * 90} key={item.title}>
              <span>{item.year}</span>
              <h3>{item.title}</h3>
              <p>
                {item.detail}
                <br />
                {item.score}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
