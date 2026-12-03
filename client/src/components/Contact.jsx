
import { useState } from "react";
import { profile } from "../data.js";

const rules = {
  name: v => v.trim().length > 1 || "Please enter your name.",
  email: v => /^\S+@\S+\.\S+$/.test(v) || "Enter a valid email.",
  message: v => v.trim().length > 9 || "Message should be at least 10 characters."
};

export default function Contact() {
  const [data, setData] = useState({
    name: "",
    email: "",
    message: ""
  });

  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("");
  const [sending, setSending] = useState(false);

  const api = import.meta.env.VITE_API_URL;

  const updateField = (key, value) => {
    setData(prev => ({ ...prev, [key]: value }));
    setErrors(prev => ({ ...prev, [key]: "" }));
    setStatus("");
  };

  const submit = async e => {
    e.preventDefault();

    const errs = {};

    for (const key in rules) {
      const result = rules[key](data[key]);
      if (result !== true) errs[key] = result;
    }

    setErrors(errs);

    if (Object.keys(errs).length) return;

    if (!api) {
      window.location.href =
        `mailto:${profile.email}?subject=${encodeURIComponent(
          "Message from " + data.name
        )}&body=${encodeURIComponent(data.message)}`;
      return;
    }

    setSending(true);
    setStatus("Sending your message...");

    try {
      const response = await fetch(api, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
      });

      if (!response.ok) throw new Error("Message could not be sent.");

      setStatus("Thank you! Your message has been sent successfully.");
      setData({ name: "", email: "", message: "" });
    } catch {
      setStatus("Something went wrong. Please try again.");
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="contact" className="contact-section">
      <p className="section-label">GET IN TOUCH</p>
      <h2>Let's Work Together</h2>

      <p className="section-description">
        Have a project idea, an opportunity, or just want to connect?
        I'd love to hear from you.
      </p>

      <div className="contact-layout">

        <div className="contact-info">
          <div className="contact-info-card">
            <span className="contact-icon">✉</span>
            <div>
              <h3>Email Me</h3>
              <a href={`mailto:${profile.email}`}>
                {profile.email}
              </a>
            </div>
          </div>

          <div className="contact-info-card">
            <span className="contact-icon">⌘</span>
            <div>
              <h3>GitHub</h3>
              <a href={profile.github} target="_blank" rel="noreferrer">
                Explore my projects ↗
              </a>
            </div>
          </div>

          <div className="contact-info-card">
            <span className="contact-icon">in</span>
            <div>
              <h3>LinkedIn</h3>
              <a href={profile.linkedin} target="_blank" rel="noreferrer">
                Connect with me ↗
              </a>
            </div>
          </div>

          <div className="contact-note">
            <span className="status-dot"></span>
            Open to opportunities and collaborations
          </div>
        </div>

        <form className="contact-form" onSubmit={submit} noValidate>
          <h3>Send me a message</h3>
          <p className="muted">I'll get back to you as soon as possible.</p>

          <label htmlFor="contact-name">Your Name</label>
          <input
            id="contact-name"
            type="text"
            placeholder="Enter your name"
            value={data.name}
            onChange={e => updateField("name", e.target.value)}
            aria-invalid={Boolean(errors.name)}
          />
          <div className="err">{errors.name}</div>

          <label htmlFor="contact-email">Email Address</label>
          <input
            id="contact-email"
            type="email"
            placeholder="Enter your email"
            value={data.email}
            onChange={e => updateField("email", e.target.value)}
            aria-invalid={Boolean(errors.email)}
          />
          <div className="err">{errors.email}</div>

          <label htmlFor="contact-message">Your Message</label>
          <textarea
            id="contact-message"
            rows="5"
            placeholder="Tell me about your idea..."
            value={data.message}
            onChange={e => updateField("message", e.target.value)}
            aria-invalid={Boolean(errors.message)}
          />
          <div className="err">{errors.message}</div>

          <button className="btn contact-submit" type="submit" disabled={sending}>
            {sending ? "Sending..." : "Send Message →"}
          </button>

          <div className="contact-status" role="status" aria-live="polite">
            {status}
          </div>
        </form>

      </div>
    </section>
  );
}
