
import { useEffect, useState } from "react";
import { Routes, Route, Link, useLocation } from "react-router-dom";
import Home from "./pages/Home.jsx";
import { Blog, Post } from "./pages/Blog.jsx";
import { profile } from "./data.js";
import { useReveal } from "./hooks/useReveal.js";

export default function App() {
  useReveal();
  const { hash, pathname } = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const el = hash && document.getElementById(hash.slice(1));
    if (el) {
      setTimeout(() => el.scrollIntoView({ behavior: "smooth" }), 100);
    } else {
      window.scrollTo(0, 0);
    }
    setMenuOpen(false);
  }, [hash, pathname]);

  const navItems = ["about", "resume", "projects", "contact"];

  return (
    <>
      <nav className="navbar">
        <div className="wrap navbar-inner">
          <Link to="/" className="brand">
            <span className="brand-icon">&lt;/&gt;</span>
            <span>{profile.name}</span>
          </Link>

          <button
            className="menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
          >
            {menuOpen ? "✕" : "☰"}
          </button>

          <div className={`nav-links ${menuOpen ? "nav-open" : ""}`}>
            {navItems.map(item => (
              <Link key={item} to={`/#${item}`}>
                {item.charAt(0).toUpperCase() + item.slice(1)}
              </Link>
            ))}

            <Link to="/blog">Blog</Link>

            <a className="nav-contact" href={`mailto:${profile.email}`}>
              Let's Talk ↗
            </a>
          </div>
        </div>
      </nav>

      <main className="wrap">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:slug" element={<Post />} />
          <Route path="*" element={<p>Page not found.</p>} />
        </Routes>
      </main>

      <footer className="site-footer">
        <div className="wrap footer-inner">
          <div>
            <Link to="/" className="footer-brand">
              {profile.name}
            </Link>
            <p>Building ideas into digital experiences.</p>
          </div>

          <div className="footer-links">
            <a href={profile.github} target="_blank" rel="noreferrer">GitHub ↗</a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>
            <a href={`mailto:${profile.email}`}>Email ↗</a>
          </div>
        </div>

        <div className="wrap footer-bottom">
          <span>© {new Date().getFullYear()} {profile.name}. All rights reserved.</span>
          <span>Designed & built with passion.</span>
        </div>
      </footer>
    </>
  );
}
