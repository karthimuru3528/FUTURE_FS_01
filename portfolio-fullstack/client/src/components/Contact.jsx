import { useState } from "react";
import { profile } from "../data.js";

const rules = {
  name: v => v.trim().length > 1 || "Please enter your name.",
  email: v => /^\S+@\S+\.\S+$/.test(v) || "Enter a valid email.",
  message: v => v.trim().length > 9 || "Message should be at least 10 characters."
};

export default function Contact() {
  const [data, setData] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("");
  const api = import.meta.env.VITE_API_URL;

  const submit = async e => {
    e.preventDefault();
    const errs = {};
    for (const k in rules) { const r = rules[k](data[k]); if (r !== true) errs[k] = r; }
    setErrors(errs);
    if (Object.keys(errs).length) return;
    if (!api) {
      window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent("Message from " + data.name)}&body=${encodeURIComponent(data.message)}`;
      return;
    }
    setStatus("Sending…");
    try {
      const r = await fetch(api, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      if (!r.ok) throw new Error();
      setStatus("Thanks! Your message was sent.");
      setData({ name: "", email: "", message: "" });
    } catch { setStatus("Something went wrong. Please try again."); }
  };

  const field = (k, props) => (
    <div>
      {k === "message"
        ? <textarea rows="5" {...props} value={data[k]} onChange={e => setData({ ...data, [k]: e.target.value })} />
        : <input {...props} value={data[k]} onChange={e => setData({ ...data, [k]: e.target.value })} />}
      <div className="err">{errors[k]}</div>
    </div>
  );

  return (
    <section id="contact"><h2>Contact</h2>
      <form onSubmit={submit} noValidate>
        {field("name", { placeholder: "Your name", "aria-label": "Name" })}
        {field("email", { type: "email", placeholder: "Your email", "aria-label": "Email" })}
        {field("message", { placeholder: "Message", "aria-label": "Message" })}
        <button className="btn" type="submit">Send message</button>
        <div className="muted" role="status">{status}</div>
      </form>
    </section>
  );
}
