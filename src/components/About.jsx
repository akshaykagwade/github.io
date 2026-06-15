import { highlights, profile } from "../data.js";
import Reveal from "./Reveal.jsx";
import SectionHeading from "./SectionHeading.jsx";

export default function About() {
  return (
    <section className="section" id="about">
      <div className="container">
        <Reveal>
          <SectionHeading eyebrow="About Me" title="Engineering ownership from design to production.">
            I work best where backend correctness, system reliability, and delivery discipline all matter at once.
          </SectionHeading>
        </Reveal>
        <div className="about-grid">
          <Reveal as="aside" className="profile-panel" delay={100}>
            <h3>Profile</h3>
            <p className="panel-copy">Software Engineer II at ION Group, based in Pune, India.</p>
            <ul className="profile-list">
              {profile.map(([label, value]) => (
                <li key={label}>
                  <strong>{label}</strong>
                  <span>{value}</span>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal className="about-copy" delay={190}>
            <p>
              I have 6+ years of experience designing and shipping enterprise-grade backend systems using Java and Spring.
              I have owned complex features end-to-end, from requirements and architecture through implementation, CI/CD,
              performance tuning, release, and production support.
            </p>
            <p>
              At ION Group, I have worked on a financial risk management platform used by large enterprise clients. My
              contributions include a distributed pricing and valuation engine, PostgreSQL migration for a core backend
              service, reconciliation pipeline optimization, AWS-based performance benchmarking, and production incident
              resolution.
            </p>
            <div className="highlight-row">
              {highlights.map((item, index) => (
                <div className="highlight" key={item.title} style={{ animationDelay: `${index * 100}ms` }}>
                  <b>{item.title}</b>
                  <span>{item.text}</span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
