import React, { useState } from "react";
import { profile } from "../data/profile";
import "./About.css";

const PAPER = ["#ffe98a", "#ffc9c2", "#c4e6f2"]; // sticky-note colours for the numbers
const PINS = ["#d23c31", "#2f6fb5", "#3c8a4e", "#d99a1f"];

/** A piece of paper on a pin. It swings when the mouse passes over it or a finger taps it. */
function Note({ tilt, pin = 0, paper, className = "", children }) {
  const [swinging, setSwinging] = useState(false);
  const swing = () => setSwinging(true);
  return (
    <div
      className={`note ${className} ${swinging ? "is-swinging" : ""}`}
      style={{ "--r": `${tilt}deg`, "--pin": PINS[pin % PINS.length], "--paper-color": paper }}
      onPointerEnter={swing}
      onPointerDown={swing}
      onAnimationEnd={() => setSwinging(false)}
    >
      {children}
    </div>
  );
}

function About() {
  const { about, stats, education, certifications } = profile;

  return (
    <section id="about" className="section">
      <div className="container">
        <header className="section__head" data-reveal>
          <span className="eyebrow">About</span>
          <h2 className="section__title">A developer who cares about the details</h2>
        </header>

        <div className="corkboard">
          {about.map((text, i) => (
            <div key={text} className={`note-slot ${i === 0 ? "note-slot--wide" : "note-slot--mid"}`} data-reveal>
              <Note tilt={i % 2 ? 1.2 : -1} pin={i} className="note--lined">
                <p>{text}</p>
              </Note>
            </div>
          ))}

          {stats.map((s, i) => (
            <div
              key={s.label}
              className={`note-slot ${i === 1 ? "note-slot--tiny" : "note-slot--small"} ${i > 0 ? "note-slot--later" : ""} ${i === 2 ? "note-slot--full" : ""}`}
              data-reveal
              style={{ "--d": `${i * 90}ms` }}
            >
              <Note tilt={[2.5, -2.5, 1.8][i % 3]} pin={i + 2} paper={PAPER[i % PAPER.length]} className="note--stat">
                <strong>{s.value}</strong>
                <span>{s.label}</span>
              </Note>
            </div>
          ))}

          <div className="note-slot note-slot--mid note-slot--half" data-reveal>
            <Note tilt={-1.4} pin={1}>
              <h3>{education.degree}</h3>
              <p>{education.school}</p>
              <p className="note__meta">
                <span>{education.period}</span>
                {education.cgpa && <span>CGPA {education.cgpa}</span>}
              </p>
            </Note>
          </div>

          <div className="note-slot note-slot--small note-slot--half" data-reveal style={{ "--d": "90ms" }}>
            <Note tilt={1.6} pin={3} paper="#dcefc8">
              <h3>Certifications</h3>
              <ul>
                {certifications.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </Note>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
