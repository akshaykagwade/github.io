import { stats } from "../data.js";
import { ArrowRightIcon, DownloadIcon } from "./Icons.jsx";
import Reveal from "./Reveal.jsx";
import SystemVisual from "./SystemVisual.jsx";

export default function Hero() {
  return (
    <section className="hero">
      <div className="container hero-grid">
        <Reveal className="hero-content">
          <p className="eyebrow">Software Engineer - Backend & Distributed Systems</p>
          <h1>Hi, I'm Akshay Kagwade.</h1>
          <p className="hero-copy">
            I design and ship enterprise-grade backend platforms with Java, Spring, distributed systems, AWS, messaging, and
            CI/CD. My work spans financial risk platforms, high-accuracy calculation engines, performance benchmarking,
            AI-assisted product knowledge, and production support for large enterprise clients.
          </p>
          <div className="hero-actions">
            <a className="btn btn-primary magnetic" href="#contact">
              Contact Me
              <ArrowRightIcon />
            </a>
            <a className="btn btn-secondary magnetic" href="Akshay_Kagwade_Resume.pdf" target="_blank" rel="noreferrer">
              Download Resume
              <DownloadIcon />
            </a>
          </div>
          <div className="hero-stats" aria-label="Career highlights">
            {stats.map((stat, index) => (
              <div className="stat" key={stat.label} style={{ animationDelay: `${index * 120 + 420}ms` }}>
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
              </div>
            ))}
          </div>
        </Reveal>
        <Reveal delay={160}>
          <SystemVisual />
        </Reveal>
      </div>
    </section>
  );
}
