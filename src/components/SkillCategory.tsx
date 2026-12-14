import type { SkillCategoryProps } from "../types";

function SkillCategory({ category, skills }: SkillCategoryProps) {
  return (
    <div className="skill-card">
      <h3 className="skill-card-title">{category}</h3>
      <ul className="skill-tags">
        {skills.map((skill) => (
          <li key={skill} className="skill-tag">
            {skill}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default SkillCategory;