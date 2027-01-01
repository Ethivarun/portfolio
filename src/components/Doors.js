import React, { useEffect, useRef, useState } from "react";
import { FiCheck } from "react-icons/fi";
import { profile } from "../data/profile";
import { enterRoom, roomPath } from "../hooks/useRoom";

const pad = (n) => String(n).padStart(2, "0");

const Plate = ({ children }) => <span className="door__plate">{children}</span>;
const Handle = ({ side = "right" }) => (
  <span className={`door__handle door__handle--${side}`} aria-hidden="true">
    <i />
  </span>
);

const OPEN_MS = 700; // let the door swing open before walking in

function Door({ s, i, room }) {
  const [opening, setOpening] = useState(false);
  const timer = useRef(null);
  useEffect(() => () => clearTimeout(timer.current), []);
  const open = opening || room === s.slug;

  const enter = (e) => {
    // leave "open in new tab" clicks to the browser
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    if (document.querySelector(".door.is-open")) return; // already walking through a door
    const still = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    setOpening(true);
    timer.current = setTimeout(() => {
      enterRoom(s.slug);
      setOpening(false);
    }, still ? 0 : OPEN_MS);
  };

  const leaves =
    s.open === "double" ? (
      <>
        <span className="door__leaf door__leaf--l">
          <Plate>{s.plate}</Plate>
          <Handle side="seam-l" />
        </span>
        <span className="door__leaf door__leaf--r">
          <Handle side="seam-r" />
        </span>
      </>
    ) : s.open === "slide-up" ? (
      <span className="door__clip">
        <span className="door__leaf">
          <Plate>{s.plate}</Plate>
          <span className="door__lift" aria-hidden="true" />
        </span>
      </span>
    ) : (
      <span className="door__leaf">
        <Plate>{s.plate}</Plate>
        <Handle side={s.open === "swing-right" ? "left" : "right"} />
      </span>
    );

  return (
    <div className={`door door--${s.open} ${open ? "is-open" : ""}`} style={{ "--door": s.color }} data-door={s.slug} data-reveal="zoom">
      <a
        className="door__frame"
        href={roomPath(s.slug)}
        aria-label={`Enter the ${s.title} room`}
        onClick={enter}
      >
        <span className="door__room">
          <span className="door__content">
            <span className="door__num">{pad(i + 1)}</span>
            <strong>{s.title}</strong>
            <em>{s.subtitle}</em>
            <ul>
              {s.points.map((p) => (
                <li key={p}>
                  <FiCheck /> {p}
                </li>
              ))}
            </ul>
          </span>
        </span>
        {leaves}
      </a>
      <span className="door__caption">
        {s.title}
        <small>Click to enter</small>
      </span>
    </div>
  );
}

function Doors({ room }) {
  return (
    <section id="services" className="section doors-section">
      <div className="container">
        <header className="section__head section__head--center" data-reveal>
          <span className="eyebrow">What I do</span>
          <h2 className="section__title">Magic happens behind the doors</h2>
          <p className="section__sub">Knock on any door — each one opens a different way.</p>
        </header>

        <div className="doors">
          {profile.services.map((s, i) => (
            <Door key={s.slug} s={s} i={i} room={room} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Doors;
