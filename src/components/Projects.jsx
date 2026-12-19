

import { ExternalLink, Github } from "lucide-react"
import { Heading, Tilt } from "../ui"
import { projects } from "../data"

const Projects = () => (
  <section id="projects">
    <div className="wrap">
      <Heading title="Featured Projects" sub="A showcase of my recent work in web development, AI applications, and innovative solutions" />

      <div className="grid-p">
        {projects.map((p) => (
          <Tilt key={p.title} max={7} className={p.featured ? "wide" : ""}>
            <article className="panel proj">
              <div className="shot"><img src={`/${p.image}`} alt={p.title} loading="lazy" /></div>
              <div className="body">
                <div className="pop">
                  <h3 style={{ fontSize: "1.5rem" }}>
                    {p.title === "DANGOL AI"
                      ? <a href={p.liveUrl} target="_blank" rel="noopener noreferrer" className="link" style={{ color: "inherit" }}>{p.title}</a>
                      : p.title}
                  </h3>
                  {p.featured && <span className="chip on" style={{ marginTop: ".5rem" }}>Featured</span>}
                </div>
                <p className="muted">{p.description}</p>
                <div className="tags">{p.technologies.map((t) => <span key={t} className="chip">{t}</span>)}</div>
                <div className="links">
                  {p.liveUrl !== "#" && <a href={p.liveUrl} target="_blank" rel="noopener noreferrer" className="link"><ExternalLink size={16} /> Live Demo</a>}
                  {p.githubUrl !== "#" && <a href={p.githubUrl} target="_blank" rel="noopener noreferrer" className="muted"><Github size={16} /> Code</a>}
                </div>
              </div>
            </article>
          </Tilt>
        ))}
      </div>
    </div>
  </section>
)

export default Projects