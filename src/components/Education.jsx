


import { GraduationCap, Calendar, MapPin, Award } from "lucide-react"
import { Heading, Tilt } from "../ui"
import { education } from "../data"

const Education = () => (
  <section id="education">
    <div className="wrap" style={{ maxWidth: "62rem" }}>
      <Heading title="My Education" sub="Academic journey and continuous learning in technology" />

      <div className="tl">
        {education.map((edu) => (
          <div key={edu.degree}>
            <i className={`dot ${edu.current ? "on" : ""}`} />
            <Tilt max={2.5} className="panel">
              <div className="flex flex-wrap justify-between gap-3 mb-4">
                <div>
                  <h3 style={{ fontSize: "1.5rem", display: "flex", gap: ".6rem", alignItems: "center" }}>
                    <GraduationCap size={22} style={{ color: "var(--gold)" }} />{edu.degree}
                  </h3>
                  <p style={{ color: "var(--gold)", fontWeight: 700, fontSize: "1.1rem", margin: ".3rem 0 .6rem" }}>{edu.institution}</p>
                  <span className={`chip ${edu.current ? "on" : ""}`}>{edu.status}</span>
                </div>
                <div className="meta" style={{ flexDirection: "column", gap: ".3rem" }}>
                  <span><Calendar size={15} />{edu.period}</span>
                  <span><MapPin size={15} />{edu.location}</span>
                  {edu.gpa && <span><Award size={15} />{edu.gpa}</span>}
                </div>
              </div>

              <p className="muted" style={{ marginBottom: "1.2rem" }}>{edu.description}</p>
              <h4 style={{ fontSize: "1.05rem", marginBottom: ".6rem" }}>Key Subjects:</h4>
              <div className="flex flex-wrap gap-2">{edu.subjects.map((s) => <span key={s} className="chip">{s}</span>)}</div>

              {edu.current && <p style={{ color: "var(--gold)", fontWeight: 600, marginTop: "1.2rem" }}>Currently Searching for Job</p>}
            </Tilt>
          </div>
        ))}
      </div>

      <div className="panel" style={{ marginTop: "4rem" }}>
        <h3 style={{ fontSize: "1.5rem", marginBottom: ".8rem" }}>Continuous Learning</h3>
        <p className="muted">
          Beyond formal education, I’m constantly learning, doing intern and searching a job through online courses, documentation, and hands-on projects. I believe in staying updated with the latest technologies and best practices in web development.
        </p>
      </div>
    </div>
  </section>
)

export default Education