
import { useState } from "react";
import { skills, resume, projects, profile } from "../data.js";

export function Skills() {
  return (
    <section id="about">
      <p className="section-label">GET TO KNOW ME</p>
      <h2>About Me & Skills</h2>

      <p className="section-description">
        {profile.about}
      </p>

      <div className="grid">
        {skills.map(([name, value]) => (
          <div className="card skill-card" key={name}>
            <div className="skill-heading">
              <b>{name}</b>
              <span>{value}%</span>
            </div>

            <div className="bar">
              <i style={{ width: value + "%" }} />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export function Resume() {
  const tabs = Object.keys(resume);
  const [tab, setTab] = useState(tabs[0]);

  return (
    <section id="resume">
      <p className="section-label">MY JOURNEY</p>
      <h2>Experience & Education</h2>

      <div className="chips">
        {tabs.map((item) => (
          <button
            key={item}
            className={item === tab ? "on" : ""}
            onClick={() => setTab(item)}
          >
            {item}
          </button>
        ))}
      </div>

      <div className="resume-list">
        {resume[tab].map(([title, date, description]) => (
          <div className="item" key={title}>
            <h3>{title}</h3>
            <div className="muted">{date}</div>
            <p>{description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}


export function Projects() {
  const cats = ["All", ...new Set(projects.map(p => p.cat))];
  const [cat, setCat] = useState("All");

  return (
    <section id="projects">
      <p className="section-label">MY WORK</p>
      <h2>Featured Projects</h2>
      <p className="section-description">
        A selection of projects that showcase my development skills
        and practical experience.
      </p>

      <div className="chips">
        {cats.map(c => (
          <button
            key={c}
            className={c === cat ? "on" : ""}
            onClick={() => setCat(c)}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="grid project-grid">
        {projects
          .filter(p => cat === "All" || p.cat === cat)
          .map((p, index) => (
            <article className="card project-card" key={p.title}>
              <div className="project-preview">
                <span className="project-preview-icon">&lt;/&gt;</span>
                <span className="project-preview-number">
                  PROJECT 0{index + 1}
                </span>
              </div>

              <div className="project-content">
                <div className="project-top">
                  <span className="project-category">{p.cat}</span>
                  <span className="project-arrow">↗</span>
                </div>

                <h3>{p.title}</h3>
                <p className="muted">{p.desc}</p>

                <div className="project-tags">
                  {p.stack.map(s => (
                    <span className="tag" key={s}>{s}</span>
                  ))}
                </div>

                <div className="project-actions">
                  <a
                    href={p.link}
                    target="_blank"
                    rel="noreferrer"
                    className="project-live-link"
                  >
                    View Project ↗
                  </a>
                </div>
              </div>
            </article>
          ))}
      </div>
    </section>
  );
}
