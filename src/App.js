import React from "react";
import "./App.css";
import { motion } from "framer-motion";

const projects = [
  {
    title: "Admission UI System",
    desc: "Redesigned a complex admission process into a simple step-by-step flow with clear document upload, status tracking, and feedback system.",
    caseStudy:
      "Problem: Confusing admission steps. Solution: Simplified UX flow with progress tracking and clean UI. Result: Better usability and reduced user confusion.",
    link: "https://www.figma.com/design/G0w3WJfG4h9t3SwLdqNIXJ/HelpingDesk?node-id=0-1&p=f&t=NaNIL1ZvMyaGUein-0",
  },
  {
    title: "Genealogy Platform",
    desc: "Designed a genealogy platform to help users explore, manage, and visualize family trees with an intuitive interface.",
    caseStudy:
      "Problem: Hard to track family history. Solution: Interactive tree structure with clean navigation. Result: Easy understanding of relationships and improved user engagement.",
    link: "https://www.figma.com/design/uQ9pIiMY9Xr6SUij9hnYfb/genealogy-app?node-id=0-1&p=f&t=YFJkUN1t1u2N0UNa-0",
  },
];

export default function App() {
  return (
    <div className="container">
      {/* Navbar */}
      <nav className="navbar">
        <h1 className="logo">Sakshi Dattatray Salunke</h1>
        <div>
          <a href="#projects">Projects</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero">
        <motion.h1 initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          Hi, I'm Sakshi
        </motion.h1>
        <p className="role">UI/UX Designer</p>
        <p className="hero-desc">
          I design intuitive and user-friendly digital experiences by solving
          real-world problems through research and clean interfaces.
        </p>
        <button className="btn">View My Work</button>
      </section>

      {/* Projects Section */}
      <section id="projects" className="projects">
        <h2>Projects</h2>
        <div className="project-grid">
          {projects.map((p, i) => (
            <motion.div key={i} whileHover={{ scale: 1.05 }} className="card">
              <h3>{p.title}</h3>
              <p>{p.desc}</p>
              <div className="case-study">
                <h4>Case Study</h4>
                <p>{p.caseStudy}</p>
              </div>
              <a href={p.link} target="_blank" rel="noopener noreferrer">
                <button
                  className="btn"
                  style={{
                    marginTop: "16px",
                    fontSize: "0.9rem",
                    padding: "8px 20px",
                  }}
                >
                  View Project →
                </button>
              </a>
            </motion.div>
          ))}
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="about">
        <h2>About Me</h2>
        <p>
          I am passionate about creating meaningful user experiences. I focus on
          solving problems using design thinking, wireframing, and modern UI
          principles.
        </p>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact">
        <h2>Contact</h2>
        <p>Email: your@email.com</p>
        <button className="btn">Download Resume</button>
      </section>

      {/* Footer */}
      <footer>© 2026 Your Name</footer>
    </div>
  );
}