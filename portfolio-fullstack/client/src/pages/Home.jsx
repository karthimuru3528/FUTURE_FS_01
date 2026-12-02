
import { useSEO } from "../hooks.js";
import { profile } from "../data.js";
import { Skills, Resume, Projects } from "../components/Sections.jsx";
import Contact from "../components/Contact.jsx";

export default function Home() {
  useSEO(`${profile.name} – ${profile.role}`, profile.about);

  return (
    <>
      <header className="hero">
        <div className="hero-content">
          <p className="hero-label">
            <span className="status-dot"></span>
            AVAILABLE FOR OPPORTUNITIES
          </p>

          <p className="hero-intro">Hello, I'm</p>

          <h1>
            {profile.name}
            <br />
            <span>{profile.role}</span>
          </h1>

          <p className="hero-description">
            {profile.about}
          </p>

          <div className="hero-buttons">
  <a className="btn" href="#projects">
    Explore My Work →
  </a>

  <a className="btn hero-secondary" href="#contact">
    Contact Me
  </a>

  <a
    className="btn resume-download"
    href="/resume.pdf"
    download="My-Resume.pdf"
  >
    ↓ Download Resume
  </a>
</div>

          <div className="hero-socials">
            <a href={profile.github} target="_blank" rel="noreferrer">
              GitHub ↗
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer">
              LinkedIn ↗
            </a>
            <a href={`mailto:${profile.email}`}>
              Email ↗
            </a>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-orbit orbit-one"></div>
          <div className="hero-orbit orbit-two"></div>

          <div className="hero-photo-card">
            <img
              src="/profile.jpeg"
              alt={`${profile.name} - Profile`}
              className="hero-profile-photo"
            />

            <div className="photo-caption">
              <span className="photo-caption-dot"></span>
              <span>{profile.role}</span>
            </div>
          </div>

          <div className="floating-code floating-one">React.js</div>
          <div className="floating-code floating-two">Node.js</div>
          <div className="floating-code floating-three">MongoDB</div>
        </div>
      </header>

      <Skills />
      <Resume />
      <Projects />
      <Contact />
    </>
  );
}
