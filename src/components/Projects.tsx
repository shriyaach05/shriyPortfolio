import "./Projects.css";
import ProjectCard from "./ProjectCard";
import Reveal from "./Reveal";
import { projects } from "../data/projects";

function Projects() {
  return (
    <section className="projects" id="projects">
      <h2 className="section-title">Projects</h2>

      <div className="projects-grid">
      {projects.map((project, index) => (
        <Reveal key={project.title} delay={index * 150}>
          <ProjectCard {...project} />
        </Reveal>
      ))}
      </div>
    </section>
  );
}

export default Projects;