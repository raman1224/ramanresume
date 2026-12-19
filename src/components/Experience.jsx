

import { Calendar, MapPin } from "lucide-react"
import { Heading, Tilt } from "../ui"
import { experiences } from "../data"

const Experience = () => (
  <section id="experience">
    <div className="wrap" style={{ maxWidth: "62rem" }}>
      <Heading title="Work Experience" sub="My journey in web development and continuous learning" />

      <div className="tl">
        {experiences.map((exp) => (
          <div key={exp.company}>
            <i className={`dot ${exp.current ? "on" : ""}`} />
            <Tilt max={2.5} className="panel">
              <div className="flex flex-wrap justify-between gap-3 mb-4">
                <div>
                  <h3 style={{ fontSize: "1.6rem" }}>{exp.title}</h3>
                  <p style={{ color: "var(--gold)", fontWeight: 700, fontSize: "1.1rem", margin: ".3rem 0 .6rem" }}>{exp.company}</p>
                  <span className="chip on">{exp.type}</span>
                </div>
                <div className="meta" style={{ flexDirection: "column", gap: ".3rem" }}>
                  <span><Calendar size={15} />{exp.period}</span>
                  <span><MapPin size={15} />{exp.location}</span>
                </div>
              </div>

              <p className="muted">{exp.description}</p>
              <h4 style={{ fontSize: "1.05rem", marginTop: "1.2rem" }}>Key Achievements:</h4>
              <ul className="ach">
                {exp.achievements.map((a) => <li key={a}>{a}</li>)}
              </ul>

              {exp.current && <p style={{ color: "var(--gold)", fontWeight: 600, marginTop: "1.2rem" }}>Currently Active</p>}
            </Tilt>
          </div>
        ))}
      </div>

      <div className="panel" style={{ marginTop: "4rem" }}>
        <h3 style={{ fontSize: "1.5rem", marginBottom: ".8rem" }}>Looking Forward</h3>
        <p className="muted">
          I’m actively seeking Frontend Developer Job to contribute to innovative Company and continue growing as a full-stack developer. My experience in both independent learning and collaborative environments has prepared me for the challenges of modern web development. I am looking forward any web dev related job.
        </p>
      </div>
    </div>
  </section>
)

export default Experience