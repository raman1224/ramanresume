

import { Github, Linkedin, Mail } from "lucide-react"
import { profile } from "../data"

const Footer = () => (
  <footer style={{ borderTop: "1px solid var(--line)", background: "var(--panel)", backdropFilter: "blur(10px)" }}>
    <div className="wrap" style={{ padding: "3.5rem 1.25rem 2rem" }}>
      <div className="grid md:grid-cols-4 gap-10">
        <div className="md:col-span-2">
          <div className="nav logo" style={{ position: "static", background: "none", border: 0, fontSize: "1.8rem", marginBottom: "1rem" }}>
            Raman<span> Dangol</span>
          </div>
          <p className="muted" style={{ maxWidth: "28rem", marginBottom: "1.2rem" }}>
            Aspiring Software Developer passionate about creating innovative web applications and AI-powered solutions. Always learning, always building.
          </p>
          <div className="flex gap-3">
            <a href={profile.github} target="_blank" rel="noopener noreferrer" className="icon" aria-label="GitHub"><Github size={18} /></a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="icon" aria-label="LinkedIn"><Linkedin size={18} /></a>
            <a href={`mailto:${profile.email}`} className="icon" aria-label="Email"><Mail size={18} /></a>
          </div>
        </div>

        <div>
          <h4 style={{ marginBottom: "1rem" }}>Quick Links</h4>
          <ul className="grid gap-2 muted" style={{ listStyle: "none", padding: 0, margin: 0 }}>
            {[["#about", "About"], ["#experience", "Experience"], ["#projects", "Projects"], ["#contact", "Contact"]].map(([h, l]) => (
              <li key={h}><a href={h} className="link" style={{ color: "inherit", fontWeight: 400 }}>{l}</a></li>
            ))}
          </ul>
        </div>

        <div>
          <h4 style={{ marginBottom: "1rem" }}>Contact</h4>
          <ul className="grid gap-2 muted" style={{ listStyle: "none", padding: 0, margin: 0 }}>
            <li>Kathmandu, Nepal</li>
            <li>{profile.phone}</li>
            <li>{profile.email}</li>
          </ul>
        </div>
      </div>

      <div className="flex flex-col md:flex-row justify-between gap-2 muted" style={{ borderTop: "1px solid var(--line)", marginTop: "2.5rem", paddingTop: "1.5rem" }}>
        <p>© {new Date().getFullYear()} Raman Dangol. All rights reserved.</p>
        <p>Developed by <a href="https://dangolai.vercel.app" target="_blank" rel="noopener noreferrer" className="link">DANGOL AI</a></p>
      </div>
    </div>
  </footer>
)

export default Footer