

import { useEffect, useRef, useState } from "react"
import PropTypes from "prop-types"
import { Menu, X, Sun, Moon, Download } from "lucide-react"

const navItems = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#education", label: "Education" },
  { href: "#contact", label: "Contact" },
]

const Header = ({ darkMode, toggleDarkMode }) => {
  const [open, setOpen] = useState(false)
  const bar = useRef(null)

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight || 1
      bar.current.style.setProperty("--p", window.scrollY / max)
    }
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <header className="nav">
      <nav className="wrap">
        <div className="row">
          <a href="#home" className="logo">Raman<span> Dangol</span></a>

          <div className="hidden md:flex items-center gap-8">
            {navItems.map((n) => <a key={n.href} href={n.href} className="l">{n.label}</a>)}
          </div>

          <div className="flex items-center gap-3">
            <a href="/Raman_Resume.pdf" download="Raman_Dangol_Resume.pdf" className="btn solid hidden md:inline-flex" style={{ padding: ".5rem 1rem" }}>
              <Download size={16} /> Resume
            </a>
            <button onClick={toggleDarkMode} className="icon" aria-label="Toggle theme">
              {darkMode ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <button onClick={() => setOpen(!open)} className="icon md:hidden" aria-label="Menu">
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {open && (
          <div className="md:hidden flex flex-col gap-4 pb-5">
            {navItems.map((n) => <a key={n.href} href={n.href} className="l" onClick={() => setOpen(false)}>{n.label}</a>)}
            <a href="/resume.pdf" download="resume.pdf" className="btn solid w-fit"><Download size={16} /> Resume</a>
          </div>
        )}
      </nav>
      <div ref={bar} className="progress" />
    </header>
  )
}

Header.propTypes = { darkMode: PropTypes.bool.isRequired, toggleDarkMode: PropTypes.func.isRequired }
export default Header