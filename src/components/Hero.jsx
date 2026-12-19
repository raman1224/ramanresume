

import { Github, Linkedin, Mail, ExternalLink } from "lucide-react"
import { Tilt } from "../ui"
import { profile } from "../data"

const Hero = () => (
  <section id="home" className="hero">
    <div className="wrap hero-grid">
      <div>
        <h1>
          <span className="hi">Hi, I’m</span>
          Raman Dangol
        </h1>
        <p className="role">Software Developer & AI Integration</p>
        <p className="muted" style={{ maxWidth: "36rem", fontSize: "1.08rem" }}>
          “Currently pursuing a Bachelor’s degree in Information Technology, I have completed internships in MERN Stack and Next.js development. My technical skills include JavaScript, TypeScript, React.js, Next.js, Node.js, Express.js, Tailwind CSS, REST API integration, authentication, Redis, PostgreSQL, and MongoDB. I also have experience working with AI technologies such as LangChain, LangGraph, RAG, embeddings, and vector databases, along with Docker and CI/CD. I am passionate about building scalable web applications and intelligent AI-powered solutions.”
        </p>

        <div className="flex flex-wrap gap-4 mt-10">
          <a href="#projects" className="btn solid">View My Work <ExternalLink size={16} /></a>
          <a href="#contact" className="btn"><Mail size={16} /> Get In Touch</a>
        </div>

        <div className="flex gap-3 mt-8">
          <a href={profile.github} target="_blank" rel="noopener noreferrer" className="icon" aria-label="GitHub"><Github size={18} /></a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="icon" aria-label="LinkedIn"><Linkedin size={18} /></a>
          <a href={`mailto:${profile.email}`} className="icon" aria-label="Email"><Mail size={18} /></a>
        </div>
      </div>

      <Tilt max={14}>
        <div className="frame">
          <img src="/raman.jpg" alt="Raman Dangol" />
        </div>
      </Tilt>
    </div>
  </section>
)

export default Hero