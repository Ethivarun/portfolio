import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { FiArrowLeft, FiArrowRight } from "react-icons/fi";
import { profile } from "../data/profile";
import { leaveRoom, roomPath, switchRoom } from "../hooks/useRoom";
import RoomScene from "./RoomScene";
import "./Room.css";

const EASE = "cubic-bezier(0.65, 0, 0.25, 1)";
const reduced = () => window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
const plainClick = (e) => e.button === 0 && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey;

/** Transform that squeezes the full-screen room into its doorway (null if the door is off screen). */
function doorway(slug) {
  const r = document.querySelector(`[data-door="${slug}"] .door__room`)?.getBoundingClientRect();
  if (!r || r.bottom < 0 || r.top > window.innerHeight) return null;
  return {
    transform: `translate(${r.left}px, ${r.top}px) scale(${r.width / window.innerWidth}, ${r.height / window.innerHeight})`,
    x: r.left + r.width / 2,
    y: r.top + r.height / 2,
  };
}

/** Moves the row of doors toward / away from the viewer around one doorway. */
function moveDoors(door, from, to, duration) {
  const doors = document.querySelector(".doors");
  if (!doors?.animate) return null;
  const box = doors.getBoundingClientRect();
  doors.style.transformOrigin = `${door.x - box.left}px ${door.y - box.top}px`;
  return doors.animate([{ transform: `scale(${from})` }, { transform: `scale(${to})` }], { duration, easing: EASE });
}

/**
 * The room behind a door. It is a full-screen layer over the home page, so the home
 * page keeps its scroll position and is exactly where you left it when you walk out.
 */
function Room({ slug }) {
  const [shown, setShown] = useState(slug); // stays set while the leaving animation plays
  const [inside, setInside] = useState(Boolean(slug));
  const direct = useRef(Boolean(slug)); // opened from a link: nothing to walk through
  const layer = useRef(null);
  const title = useRef(null);
  if (slug && slug !== shown) setShown(slug);

  const isOpen = Boolean(slug);

  // While inside: hide and lock the home page. Cleanup always releases it.
  useLayoutEffect(() => {
    if (!isOpen || !inside) return;
    document.body.style.overflow = "hidden";
    document.documentElement.classList.add("in-room");
    return () => {
      document.body.style.overflow = "";
      document.documentElement.classList.remove("in-room");
    };
  }, [isOpen, inside]);

  // Walk in / walk out
  useLayoutEffect(() => {
    const el = layer.current;
    if (!el) return;
    const running = [];
    const play = (animation, done) => {
      running.push(animation);
      if (done) animation.onfinish = done;
    };

    if (isOpen) {
      if (direct.current) return;
      const door = !reduced() && el.animate && doorway(slug);
      if (!door) {
        setInside(true);
        return;
      }
      play(
        el.animate(
          [
            { transform: door.transform, opacity: 0 },
            { opacity: 1, offset: 0.25 },
            { transform: "none", opacity: 1 },
          ],
          { duration: 900, easing: EASE }
        ),
        () => setInside(true)
      );
      const doors = moveDoors(door, 1, 2, 900);
      if (doors) running.push(doors);
    } else {
      direct.current = false;
      setInside(false);
      const target = window.history.state?.scrollTo;
      if (target) document.getElementById(target)?.scrollIntoView({ behavior: "instant" });
      const gone = () => {
        setShown(null);
        if (!target || target === "services")
          document.querySelector(`[data-door="${shown}"] .door__frame`)?.focus({ preventScroll: true });
      };
      if (reduced() || !el.animate) {
        gone();
        return;
      }
      const door = doorway(shown);
      play(
        el.animate(
          [
            { transform: "none", opacity: 1 },
            { opacity: 1, offset: door ? 0.6 : 0 },
            { transform: door ? door.transform : "none", opacity: 0 },
          ],
          { duration: door ? 750 : 350, easing: EASE, fill: "forwards" }
        ),
        gone
      );
      const doors = door && moveDoors(door, 1.7, 1, 750);
      if (doors) running.push(doors);
    }
    return () => running.forEach((a) => a.cancel());
    // only entering and leaving animate here; room-to-room is handled by CSS
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen]);

  const service = profile.services.find((s) => s.slug === shown);

  // New room: start at the top, move focus to its title, update the tab title
  useEffect(() => {
    if (!isOpen || !inside || !service) return;
    const old = document.title;
    document.title = `${service.title} · ${profile.name}`;
    layer.current?.scrollTo({ top: 0, behavior: "instant" });
    title.current?.focus({ preventScroll: true });
    return () => {
      document.title = old;
    };
  }, [isOpen, inside, service]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => e.key === "Escape" && leaveRoom();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen]);

  if (!service) return null;

  const index = profile.services.indexOf(service);
  const next = profile.services[(index + 1) % profile.services.length];
  const work = service.projects.map((t) => profile.projects.find((p) => p.title === t)).filter(Boolean);

  return (
    <div className={`room ${inside ? "is-inside" : ""}`} ref={layer} style={{ "--door": service.color }}>
      <div className="room__light" aria-hidden="true" />
      <header className="room__bar">
        <button type="button" className="btn btn--ghost btn--sm" onClick={() => leaveRoom()}>
          <FiArrowLeft /> Back to the doors
        </button>
        <span className="room__count">Room {index + 1} of {profile.services.length}</span>
      </header>

      <main key={service.slug} className="room__content">
        <section className="room__hall">
          <div className="room__floor" aria-hidden="true" />
          <div className="container room__hall-inner">
            <div className="room__intro">
              <span className="eyebrow">{service.subtitle}</span>
              <h1 ref={title} tabIndex={-1}>{service.title}</h1>
              <p>{service.intro}</p>
              <ul className="chips room__tools" aria-label="Tools">
                {service.tools.map((t) => <li key={t} className="chip">{t}</li>)}
              </ul>
            </div>
            <div className="room__wall">
              <span className="room__lamp" aria-hidden="true" />
              <RoomScene slug={service.slug} />
            </div>
          </div>
        </section>

        <section className="container room__section">
          <h2>What you get</h2>
          <div className="room__grid">
            {service.points.map((p, i) => (
              <div key={p} className="card">
                <h3>{p}</h3>
                <p className="muted">{service.details[i]}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="container room__section">
          <h2>Related work</h2>
          <div className="room__grid room__grid--work">
            {work.map((p) => (
              <article key={p.title} className="card">
                <span className="project__tag">{p.tag}</span>
                <h3>{p.title}</h3>
                <p className="muted">{p.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="container room__exit">
          <a
            href="/#contact"
            className="btn btn--primary"
            onClick={(e) => {
              if (!plainClick(e)) return;
              e.preventDefault();
              leaveRoom("contact");
            }}
          >
            Talk to me about this
          </a>
          <a
            href={roomPath(next.slug)}
            className="btn btn--ghost"
            onClick={(e) => {
              if (!plainClick(e)) return;
              e.preventDefault();
              switchRoom(next.slug);
            }}
          >
            Next door: {next.title} <FiArrowRight />
          </a>
        </section>
      </main>
    </div>
  );
}

export default Room;
