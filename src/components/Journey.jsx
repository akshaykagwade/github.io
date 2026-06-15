import { journey } from "../data.js";
import Reveal from "./Reveal.jsx";
import SectionHeading from "./SectionHeading.jsx";
import Tags from "./Tags.jsx";

export default function Journey() {
  return (
    <section className="section" id="journey">
      <div className="container">
        <Reveal>
          <SectionHeading eyebrow="Journey" title="Experience and delivery highlights." />
        </Reveal>
        <div className="timeline">
          {journey.map((item, index) => (
            <Reveal as="article" className="timeline-item" delay={index * 100} key={item.title}>
              <div className="timeline-date">{item.date}</div>
              <div>
                <h3>{item.title}</h3>
                <p>{item.meta}</p>
                <ul>
                  {item.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
                <Tags tags={item.tags} />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
