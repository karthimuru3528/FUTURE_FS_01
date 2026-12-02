import { useEffect } from "react";
import { Routes, Route, Link, useLocation } from "react-router-dom";
import Home from "./pages/Home.jsx";
import { Blog, Post } from "./pages/Blog.jsx";
import { profile } from "./data.js";

export default function App() {
  const { hash, pathname } = useLocation();
  useEffect(() => {
    const el = hash && document.getElementById(hash.slice(1));
    el ? el.scrollIntoView({ behavior: "smooth" }) : window.scrollTo(0, 0);
  }, [hash, pathname]);
  return (
    <>
      <nav><div className="wrap">
        <Link to="/"><b>{profile.name}</b></Link>
        <div>{["about", "resume", "projects", "contact"].map(s => <Link key={s} to={`/#${s}`}>{s}</Link>)}
          <Link to="/blog">blog</Link></div>
      </div></nav>
      <main className="wrap">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:slug" element={<Post />} />
          <Route path="*" element={<p>Page not found.</p>} />
        </Routes>
      </main>
      <footer>© 2026 {profile.name} · <a href={profile.github}>GitHub</a> · <a href={profile.linkedin}>LinkedIn</a></footer>
    </>
  );
}
