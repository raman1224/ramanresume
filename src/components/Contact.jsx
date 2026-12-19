

import { createElement, useState } from "react"
import { Mail, Phone, MapPin, Send, Github, Linkedin, MessageCircle, Loader2 } from "lucide-react"
import emailjs from "@emailjs/browser"
import { Heading, Tilt } from "../ui"
import { profile } from "../data"

const contactInfo = [
  { icon: Mail, label: "Email", value: profile.email, href: `mailto:${profile.email}` },
  { icon: Phone, label: "Phone", value: profile.phone, href: "tel:+9779763774451" },
  { icon: MapPin, label: "Location", value: "Kathmandu, Nepal" },
]

const Contact = () => {
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [status, setStatus] = useState({ success: false, message: "" })

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    setStatus({ success: false, message: "" })
    try {
      const response = await emailjs.send(
        "service_s3fac5j",
        "template_ymib3ir",
        {
          from_name: formData.name,
          from_email: formData.email,
          to_email: profile.email,
          subject: formData.subject,
          message: formData.message,
          reply_to: formData.email,
        },
        "e4wTbaV9PZQNvBwQT"
      )
      if (response.status === 200) {
        setStatus({ success: true, message: "Thank you for your message! I'll get back to you within 24 hours." })
        setFormData({ name: "", email: "", subject: "", message: "" })
      }
    } catch (error) {
      console.error("Failed to send message:", error)
      setStatus({ success: false, message: `Sorry, there was an error sending your message. Please try again later or contact me directly at ${profile.email}.` })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section id="contact">
      <div className="wrap">
        <Heading
          title="Get In Touch"
          sub="Ready to bring your ideas to life? Let's discuss your next project or just say hello. I'm always excited about new opportunities and creative collaborations."
        />

        <div className="cols" style={{ alignItems: "start" }}>
          <div>
            <h3 style={{ fontSize: "1.7rem", marginBottom: "1.2rem" }}>Let's Connect</h3>
            <div style={{ borderBottom: "1px solid var(--line)" }}>
              {contactInfo.map(({ icon, label, value, href }) => {
                const inner = (
                  <>
                    {createElement(icon, { size: 20 })}
                    <div><b>{label}</b><div className="muted">{value}</div></div>
                  </>
                )
                return href
                  ? <a key={label} href={href} className="contact-row">{inner}</a>
                  : <div key={label} className="contact-row">{inner}</div>
              })}
            </div>

            <h4 style={{ fontSize: "1.1rem", margin: "2rem 0 1rem" }}>Follow My Journey</h4>
            <div className="flex gap-3">
              <a href={profile.github} target="_blank" rel="noopener noreferrer" className="icon" aria-label="GitHub"><Github size={18} /></a>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="icon" aria-label="LinkedIn"><Linkedin size={18} /></a>
              <a href={profile.whatsapp} target="_blank" rel="noopener noreferrer" className="icon" aria-label="WhatsApp"><MessageCircle size={18} /></a>
            </div>

            <Tilt max={5} className="panel" style={{ marginTop: "2.5rem" }}>
              <h4 style={{ fontSize: "1.1rem", marginBottom: ".6rem" }}>Availability Status</h4>
              <p style={{ fontWeight: 600, color: "var(--gold)" }}>Available for new projects</p>
              <p className="muted" style={{ fontSize: ".95rem" }}>
                Currently accepting freelance work and full-time opportunities. Let's build something amazing together!
              </p>
            </Tilt>
          </div>

          <form onSubmit={handleSubmit} className="panel grid gap-5">
            {status.message && (
              <p role="status" style={{ padding: ".9rem 1rem", borderLeft: `3px solid ${status.success ? "var(--blue)" : "#e5484d"}`, background: "var(--line)" }}>
                {status.message}
              </p>
            )}
            <div className="grid sm:grid-cols-2 gap-5">
              <div><label htmlFor="name">Your Name *</label><input className="field" id="name" name="name" value={formData.name} onChange={handleChange} required placeholder="Enter your name" /></div>
              <div><label htmlFor="email">Email Address *</label><input className="field" type="email" id="email" name="email" value={formData.email} onChange={handleChange} required placeholder="Enter your email" /></div>
            </div>
            <div><label htmlFor="subject">Subject *</label><input className="field" id="subject" name="subject" value={formData.subject} onChange={handleChange} required placeholder="What's this about?" /></div>
            <div><label htmlFor="message">Message *</label><textarea className="field" id="message" name="message" rows={6} value={formData.message} onChange={handleChange} required placeholder="Tell me about your project, your vision, or just say hello... I'd love to hear from you!" style={{ resize: "none" }} /></div>

            <button type="submit" disabled={isSubmitting} className="btn solid" style={{ justifyContent: "center" }}>
              {isSubmitting ? <><Loader2 size={18} className="animate-spin" /> Sending your message...</> : <><Send size={18} /> Launch Message</>}
            </button>
            <p className="muted" style={{ textAlign: "center", fontSize: ".9rem" }}>
              I typically respond within a few hours. Let's create something extraordinary together!
            </p>
          </form>
        </div>
      </div>
    </section>
  )
}

export default Contact