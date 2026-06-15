import { contact } from "../data.js";
import Reveal from "./Reveal.jsx";

export default function Contact() {
  return (
    <section className="section" id="contact">
      <div className="container contact-wrap">
        <Reveal className="contact-card">
          <p className="eyebrow contact-eyebrow">Contact</p>
          <h2>Let's build reliable systems.</h2>
          <p>
            I am open to backend, platform, distributed systems, cloud infrastructure, and enterprise product engineering
            opportunities where ownership and technical depth matter.
          </p>
          <div className="contact-actions">
            <a className="btn btn-secondary" href={contact.emailHref}>
              Email Me
            </a>
            <a className="btn btn-secondary" href="Akshay_Kagwade_Resume.pdf" target="_blank" rel="noreferrer">
              Resume PDF
            </a>
          </div>
        </Reveal>
        <Reveal as="aside" className="contact-panel" delay={130}>
          <h3>Get in touch</h3>
          <ul className="contact-list">
            <li>
              <strong>Phone</strong>
              <a href={contact.phoneHref}>{contact.phone}</a>
            </li>
            <li>
              <strong>Email</strong>
              <a href={contact.emailHref}>{contact.email}</a>
            </li>
            <li>
              <strong>LinkedIn</strong>
              <a href={contact.linkedinHref} target="_blank" rel="noreferrer">
                {contact.linkedin}
              </a>
            </li>
            <li>
              <strong>Location</strong>
              <span>{contact.location}</span>
            </li>
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
