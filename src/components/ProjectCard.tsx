import type { Project } from "../types";

function ProjectCard({ title, description, tech, githubUrl, liveUrl }: Project) {
  return (
    <article className="project-card">
      <h3 className="project-title">{title}</h3>
      <p className="project-description">{description}</p>

      <ul className="project-tech">
        {tech.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>

      <div className="project-links">
        <a href={githubUrl} target="_blank" rel="noreferrer">
          GitHub
        </a>
        {liveUrl && (
          <a href={liveUrl} target="_blank" rel="noreferrer">
            Live Demo
          </a>
        )}
      </div>
    </article>
  );
}

export default ProjectCard;