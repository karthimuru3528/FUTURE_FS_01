import { useState } from "react";
import { skills, resume, projects, profile } from "../data.js";

export function Skills() {
  return (
    <section id="about"><h2>About &amp; skills</h2>
      <p className="muted">{profile.about}</p>
      <div className="grid">{skills.map(([n, v]) => (
        <div className="card" key={n}><b>{n}</b><div className="bar"><i style={{ width: v + "%" }} /></div></div>))}
      </div>
    </section>
  );
}

export function Resume() {
  const tabs = Object.keys(resume);
  const [tab, setTab] = useState(tabs[0]);
  return (
    <section id="resume"><h2>Resume</h2>
      <div className="chips">{tabs.map(t => (
        <button key={t} className={t === tab ? "on" : ""} onClick={() => setTab(t)}>{t}</button>))}</div>
      {resume[tab].map(([a, b, c]) => (
        <div className="item" key={a}><h3>{a}</h3><div className="muted">{b}</div><p>{c}</p></div>))}
    </section>
  );
}

export function Projects() {
  const cats = ["All", ...new Set(projects.map(p => p.cat))];
  const [cat, setCat] = useState("All");
  return (
    <section id="projects"><h2>Projects</h2>
      <div className="chips">{cats.map(c => (
        <button key={c} className={c === cat ? "on" : ""} onClick={() => setCat(c)}>{c}</button>))}</div>
      <div className="grid">{projects.filter(p => cat === "All" || p.cat === cat).map(p => (
        <article className="card" key={p.title}><h3>{p.title}</h3>
          <p className="muted">{p.desc}</p>
          {p.stack.map(s => <span className="tag" key={s}>{s}</span>)}
          <p><a href={p.link}>View project →</a></p>
        </article>))}
      </div>
    </section>
  );
}
