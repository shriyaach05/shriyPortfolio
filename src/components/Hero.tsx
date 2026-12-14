import "./Hero.css";
import type { HeroProps } from "../types";

function Hero({ name, role, tagline }: HeroProps) {
  return (
    <section className="hero" id="home">
      <p className="hero-greeting">Hi, I'm</p>
      <h1 className="hero-name">{name}</h1>
      <h2 className="hero-role">{role}</h2>
      <p className="hero-tagline">{tagline}</p>

      <div className="hero-buttons">
        <a href="#projects" className="btn btn-primary">
          View Projects
        </a>
        <a href="#contact" className="btn btn-outline">
          Contact Me
        </a>
      </div>
    </section>
  );
}

export default Hero;