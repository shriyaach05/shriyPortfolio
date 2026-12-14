import "./About.css";
import { about } from "../data/about";

function About() {
  return (
    <section className="about" id="about">
      <h2 className="section-title">{about.heading}</h2>

      <div className="about-content">
        <div className="about-text">
          {about.paragraphs.map((text, index) => (
            <p key={index}>{text}</p>
          ))}
        </div>

        <ul className="about-highlights">
          {about.highlights.map((item) => (
            <li key={item.label}>
              <span className="highlight-label">{item.label}</span>
              <span className="highlight-value">{item.value}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default About;