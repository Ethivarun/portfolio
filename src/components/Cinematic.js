import React, { useEffect, useRef, useState } from "react";
import { profile } from "../data/profile";

const GREETING_MS = 800; // time for each language
const CURTAIN_MS = 1400; // curtain opening + hero sliding in

/**
 * Letterbox intro: greets in each language, then the curtain opens. Plays once per
 * browser tab. Clicking, scrolling or pressing a key skips straight to the curtain.
 */
export function Intro() {
  const { greetings } = profile;
  const last = greetings.length; // step 0…last-1 = greetings, step "last" = curtain opening
  const [step, setStep] = useState(0);
  const [show, setShow] = useState(() => {
    try {
      if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return false;
      return !sessionStorage.getItem("introSeen");
    } catch (e) {
      return true;
    }
  });
  const opening = step >= last;

  useEffect(() => {
    if (!show) return;
    const t = setTimeout(
      () => (opening ? setShow(false) : setStep(step + 1)),
      opening ? CURTAIN_MS : GREETING_MS
    );
    return () => clearTimeout(t);
  }, [show, step, opening]);

  // the hero stays hidden until the curtain starts to open
  useEffect(() => {
    if (!show) return;
    const { classList } = document.documentElement;
    classList.add("is-intro");
    return () => classList.remove("is-intro");
  }, [show]);

  useEffect(() => {
    if (!show || opening) return;
    try {
      sessionStorage.setItem("introSeen", "1");
    } catch (e) {}
    const { classList } = document.documentElement;
    const skip = () => setStep(last);
    const events = ["pointerdown", "wheel", "touchmove", "keydown"];
    classList.add("is-intro-wait");
    events.forEach((n) => window.addEventListener(n, skip, { passive: true }));
    return () => {
      classList.remove("is-intro-wait");
      events.forEach((n) => window.removeEventListener(n, skip));
    };
  }, [show, opening, last]);

  if (!show) return null;
  const greeting = greetings[Math.min(step, last - 1)];
  return (
    <div className={`intro ${opening ? "is-opening" : ""}`} aria-hidden="true">
      <div className="intro__bar intro__bar--top" />
      <div className="intro__bar intro__bar--bottom" />
      <div className="intro__title">
        <span key={greeting.lang} lang={greeting.lang} className="intro__name">{greeting.text}</span>
        <span key={`${greeting.lang}-role`} lang={greeting.lang} className="intro__role">{greeting.role}</span>
      </div>
    </div>
  );
}

/** Thin gradient bar at the top showing how far down the page you are. */
export function ScrollProgress() {
  const ref = useRef(null);
  useEffect(() => {
    let raf = 0;
    let max = 0; // cached: reading scrollHeight on every scroll frame is slow
    const update = () => {
      raf = 0;
      if (ref.current) ref.current.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    const measure = () => {
      max = document.documentElement.scrollHeight - window.innerHeight;
      onScroll();
    };
    measure();
    const ro = "ResizeObserver" in window ? new ResizeObserver(measure) : null;
    ro?.observe(document.body);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", measure);
    return () => {
      ro?.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", measure);
      cancelAnimationFrame(raf);
    };
  }, []);
  return <div className="scroll-progress" ref={ref} aria-hidden="true" />;
}
