import React, { useEffect, useRef, useState } from "react";
import { FiMail, FiPhone, FiGithub, FiLinkedin, FiSend, FiAlertCircle } from "react-icons/fi";
import { profile } from "../data/profile";
import { Postbox, PostingScene } from "./Letterbox";

const WEBHOOK_URL = "https://cloud.activepieces.com/api/v1/webhooks/ZY4GY4hVZoJA5yeOoPRf5";
const FOLD_MS = 1300; // time for the letter to fold, even when the reply is instant
const TIMEOUT_MS = 20000; // never leave the visitor waiting forever
const EMPTY = { name: "", email: "", message: "" };

function Contact() {
  const [form, setForm] = useState(EMPTY);
  const [status, setStatus] = useState("idle"); // idle | sending | success | error

  const formRef = useRef(null);
  const nameRef = useRef(null);
  const thanksRef = useRef(null);
  const away = status === "sending" || status === "success"; // the letter is on its way
  const ready = Object.values(form).every((v) => v.trim());

  useEffect(() => {
    if (status === "success") thanksRef.current?.focus({ preventScroll: true });
  }, [status]);

  const writeAnother = () => {
    setStatus("idle");
    requestAnimationFrame(() => nameRef.current?.focus({ preventScroll: true }));
  };

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    if (away) return;
    setStatus("sending");
    // keep the whole animation in view (on phones the button is at the very bottom)
    const box = formRef.current.getBoundingClientRect();
    if (box.top < 68 || box.bottom > window.innerHeight) formRef.current.scrollIntoView({ block: "center" });

    const abort = new AbortController();
    const timer = setTimeout(() => abort.abort(), TIMEOUT_MS);
    const folded = new Promise((done) => setTimeout(done, FOLD_MS));
    try {
      const res = await fetch(WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
        signal: abort.signal,
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      await folded;
      setForm(EMPTY);
      setStatus("success");
    } catch (err) {
      console.error("Error sending message:", err);
      await folded;
      setStatus("error"); // the letter comes back with everything still written on it
    } finally {
      clearTimeout(timer);
    }
  };

  const channels = [
    { icon: FiMail, label: "Email", value: profile.email, href: `mailto:${profile.email}` },
    { icon: FiPhone, label: "Phone", value: profile.phone, href: `tel:${profile.phone.replace(/\s/g, "")}` },
    profile.github && { icon: FiGithub, label: "GitHub", value: profile.github.replace(/^https?:\/\//, ""), href: profile.github },
    profile.linkedin && { icon: FiLinkedin, label: "LinkedIn", value: profile.linkedin.replace(/^https?:\/\//, ""), href: profile.linkedin },
  ].filter(Boolean);

  return (
    <section id="contact" className="section">
      <div className="container">
        <header className="section__head" data-reveal>
          <span className="eyebrow">Contact</span>
          <h2 className="section__title">Let's build something together</h2>
          <p className="section__sub">
            Have a project, a role, or just a question? My inbox is always open — I usually reply within a day.
          </p>
        </header>

        <div className="contact">
          <div className="contact__channels" data-reveal="left">
            {channels.map(({ icon: Icon, label, value, href }) => (
              <a key={label} href={href} className="card channel" target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer">
                <span className="info-card__icon"><Icon /></span>
                <span>
                  <span className="channel__label">{label}</span>
                  <span className="channel__value">{value}</span>
                </span>
              </a>
            ))}
          </div>

          <form ref={formRef} className="card contact__form" onSubmit={onSubmit} data-reveal="right" style={{ "--d": "120ms" }}>
            <div className={`contact__fields ${away ? "is-away" : ""}`} inert={away}>
              <div className="field-row">
                <label className="field">
                  <span>Name</span>
                  <input ref={nameRef} name="name" value={form.name} onChange={onChange} placeholder="Your full name" required />
                </label>
                <label className="field">
                  <span>Email</span>
                  <input type="email" name="email" value={form.email} onChange={onChange} placeholder="you@company.com" required />
                </label>
              </div>
              <label className="field">
                <span>Message</span>
                <textarea name="message" rows="5" value={form.message} onChange={onChange} placeholder="Tell me a little about what you need…" required />
              </label>

              <div className="contact__footer">
                <button type="submit" className="btn btn--primary">
                  Send message <FiSend />
                </button>
                {status === "error" && (
                  <span className="form-status form-status--err" role="alert">
                    <FiAlertCircle /> Couldn't send. Please email me directly.
                  </span>
                )}
                <Postbox className={`postbox--mini ${ready ? "is-ready" : ""}`} />
              </div>
            </div>

            {away && (
              <div className="contact__scene">
                <PostingScene posted={status === "success"} />
                {status === "sending" ? (
                  <div className="contact__scene-text" role="status">Posting your letter…</div>
                ) : (
                  <div className="contact__scene-text is-posted" role="status">
                    <strong ref={thanksRef} tabIndex={-1}>Thanks! I'll get back to you soon.</strong>
                    <button type="button" className="btn btn--ghost btn--sm" onClick={writeAnother}>
                      Write another letter
                    </button>
                  </div>
                )}
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}

export default Contact;
