
import { Code, Lightbulb, Users } from "lucide-react"
import { Heading, Tilt } from "../ui"
import { aboutLinks, highlights } from "../data"

const icons = { Code, Lightbulb, Users }

const About = () => (
  <section id="about">
    <div className="wrap">
      <Heading
        title="About Me"
        sub="Passionate learner and aspiring developer dedicated to creating impactful digital solutions"
      />

      <div className="cols">
        <Tilt max={8}>
          <img src="/hack3.jpg" alt="Developer workspace" style={{ width: "100%", borderRadius: "28px", display: "block", boxShadow: "0 40px 60px -30px rgba(0,0,0,.5)" }} />
        </Tilt>

        <div>
          <h3 style={{ fontSize: "1.7rem", marginBottom: "1rem" }}>My Learning Journey</h3>
          <p className="muted" style={{ fontSize: "1.1rem", marginBottom: "1.2rem" }}>
            Aspiring Software Developer with experience in creating dynamic websites and applications through personal projects. Building my skills through projects including{" "}
            {aboutLinks.map(([label, url], i) => (
              <span key={url}>
                {i > 0 && (i === aboutLinks.length - 1 ? " and " : ", ")}
                <a href={url} target="_blank" rel="noopener noreferrer" className="link">{label}</a>
              </span>
            ))}
            .
          </p>
          <p className="muted" style={{ fontSize: "1.1rem" }}>
            Skilled in HTML, CSS, Tailwind CSS, JavaScript, TypeScript, React.js, Next js, Node.js, Express.js, MongoDB, PostgreSQL, Redis, Auth, REST APIs, Git, GitHub, Docker, CI/CD, API integration, Lanchain, Langraph, Vector DB, RAG and responsive design. Continuously expanding my knowledge through coursework and practical application.
          </p>
        </div>
      </div>

      <div className="rules" style={{ marginTop: "4rem" }}>
        {highlights.map((h) => {
          const Icon = icons[h.icon] || Code;
          return (
            <div key={h.title}>
              <Icon size={26} />
              <h4>{h.title}</h4>
              <p className="muted" style={{ fontSize: ".95rem" }}>{h.description}</p>
            </div>
          )
        })}
      </div>
    </div>
  </section>
)

export default About