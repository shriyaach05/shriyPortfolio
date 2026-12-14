import "./Skills.css";
import SkillCategory from "./SkillCategory";
import { skillCategories } from "../data/skills";

function Skills() {
  return (
    <section className="skills" id="skills">
      <h2 className="section-title">Skills</h2>

      <div className="skills-grid">
        {skillCategories.map((item) => (
          <SkillCategory
            key={item.category}
            category={item.category}
            skills={item.skills}
          />
        ))}
      </div>
    </section>
  );
}

export default Skills;