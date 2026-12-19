

import { Heading } from "../ui";
import { skillCategories } from "../data";

const Skills = () => (
  <section id="skills">
    <div className="wrap">
      <Heading
        title="My Skills"
        sub="Technologies and tools I use to build modern web applications and AI-powered solutions."
      />

      <div className="grid md:grid-cols-2 gap-x-16 gap-y-14">
        {skillCategories.map((cat) => (
          <div key={cat.title} className="skill-category">
            <h3 className="skill-heading">
              {cat.title}
            </h3>

            <div className="skill-tags">
              {cat.skills.map((skill) => (
                <span className="skill-tag" key={skill}>
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div style={{ marginTop: "5rem", maxWidth: "40rem" }}>
        <h3 style={{ fontSize: "1.8rem", marginBottom: ".8rem" }}>
          Always Learning
        </h3>

        <p className="muted" style={{ fontSize: "1.1rem" }}>
          I’m constantly expanding my skill set and staying updated
          with modern technologies. Currently exploring advanced
          Next.js patterns, backend engineering, AI integration,
          and modern deployment strategies.
        </p>
      </div>
    </div>
  </section>
);

export default Skills;
