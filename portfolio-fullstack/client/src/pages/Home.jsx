import { useSEO } from "../hooks.js";
import { profile } from "../data.js";
import { Skills, Resume, Projects } from "../components/Sections.jsx";
import Contact from "../components/Contact.jsx";

export default function Home() {
  useSEO(`${profile.name} – ${profile.role}`, profile.about);
  return (
    <>
      <header style={{ padding: "72px 0 24px" }}>
        <p className="muted">Hello, I’m</p>
        <h1>{profile.name}, a {profile.role.toLowerCase()}.</h1>
        <p className="muted">{profile.about}</p>
        <a className="btn" href="#projects">View my work</a>
      </header>
      <Skills /><Resume /><Projects /><Contact />
    </>
  );
}
