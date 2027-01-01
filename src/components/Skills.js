import React, { useEffect, useRef, useState } from "react";
import { FiMonitor, FiServer, FiLayers, FiTool, FiCloud, FiLink } from "react-icons/fi";
import {
  SiReact, SiJavascript, SiHtml5, SiCss3, SiMantine, SiBootstrap, SiNodedotjs, SiMongodb, SiPython,
  SiKeycloak, SiDocusaurus, SiDocker, SiAmazons3, SiRazorpay, SiJest, SiGithub, SiPostman, SiJira,
} from "react-icons/si";
import { VscAzure, VscVscode } from "react-icons/vsc";
import { profile } from "../data/profile";
import "./Skills.css";

const ICONS = {
  Frontend: FiMonitor,
  "Backend & Data": FiServer,
  "Platforms & Auth": FiLayers,
  "Cloud & DevOps": FiCloud,
  Integrations: FiLink,
  "Testing & Tools": FiTool,
};

// Logo and colour for each tool; anything not listed gets a plain tool icon
const TOOLS = {
  React: [SiReact, "#61dafb"],
  JavaScript: [SiJavascript, "#f7df1e"],
  HTML: [SiHtml5, "#f16529"],
  CSS: [SiCss3, "#4aa8e8"],
  "Mantine UI": [SiMantine, "#5cb3fa"],
  Bootstrap: [SiBootstrap, "#a98be0"],
  "Node.js": [SiNodedotjs, "#7cc46a"],
  MongoDB: [SiMongodb, "#5cc15c"],
  Python: [SiPython, "#6fa8d8"],
  "Keycloak SSO": [SiKeycloak, "#62b0e4"],
  Docusaurus: [SiDocusaurus, "#4fd06b"],
  Docker: [SiDocker, "#4aa8f0"],
  "AWS S3": [SiAmazons3, "#8cc152"],
  Azure: [VscAzure, "#4aa8f0"],
  "Razorpay payments": [SiRazorpay, "#5b9dff"],
  Jest: [SiJest, "#e0647f"],
  "Git & GitHub": [SiGithub, "#ffffff"],
  Postman: [SiPostman, "#ff8458"],
  Jira: [SiJira, "#5b9dff"],
  "VS Code": [VscVscode, "#4ab0f5"],
};
const TILT = [-2, 1.5, -1, 2, -1.5, 1]; // tools never lie perfectly straight

function Drawer({ title, items, open, onToggle }) {
  const Icon = ICONS[title] || FiLayers;
  return (
    <li className={`drawer ${open ? "is-open" : ""}`}>
      <button type="button" className="drawer__front" aria-expanded={open} onClick={onToggle}>
        <Icon className="drawer__icon" aria-hidden="true" />
        <span className="drawer__label">{title}</span>
        <span className="drawer__count">{items.length} tools</span>
      </button>
      <div className="drawer__slide">
        <div className="drawer__tray">
          <ul className="drawer__tools">
            {items.map((name, i) => {
              const [Logo, color] = TOOLS[name] || [FiTool];
              return (
                <li key={name} className="tool" style={{ "--i": i, "--r": `${TILT[i % TILT.length]}deg`, "--c": color }}>
                  <Logo aria-hidden="true" /> {name}
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </li>
  );
}

function Skills() {
  const { skills } = profile;
  const [open, setOpen] = useState([]); // titles of the open drawers
  const box = useRef(null);
  const touched = useRef(false);
  const allOpen = open.length === skills.length;

  // The first drawer slides open by itself when the toolbox comes into view
  useEffect(() => {
    const openFirst = () => !touched.current && setOpen([skills[0].title]);
    if (!("IntersectionObserver" in window)) {
      openFirst();
      return;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        openFirst();
      },
      { threshold: 0.3 }
    );
    io.observe(box.current);
    return () => io.disconnect();
  }, [skills]);

  const toggle = (title) => {
    touched.current = true;
    setOpen((now) => (now.includes(title) ? now.filter((t) => t !== title) : [...now, title]));
  };
  const toggleAll = () => {
    touched.current = true;
    setOpen(allOpen ? [] : skills.map((s) => s.title));
  };

  const half = Math.ceil(skills.length / 2);
  return (
    <section id="skills" className="section">
      <div className="container">
        <header className="section__head" data-reveal>
          <span className="eyebrow">Skills</span>
          <h2 className="section__title">My tech stack</h2>
          <p className="section__sub">Pull a drawer to see the tools I work with.</p>
        </header>

        <div className="toolbox" ref={box} data-reveal="zoom">
          <span className="toolbox__handle" aria-hidden="true" />
          <div className="toolbox__lid">
            <span className="toolbox__plate">{profile.shortName}'s tools</span>
            <button type="button" className="toolbox__all" onClick={toggleAll}>
              {allOpen ? "Close all" : "Open all drawers"}
            </button>
          </div>
          <div className="toolbox__body">
            {[skills.slice(0, half), skills.slice(half)].map((stack, i) => (
              <ul key={i} className="toolbox__stack">
                {stack.map((s) => (
                  <Drawer key={s.title} {...s} open={open.includes(s.title)} onToggle={() => toggle(s.title)} />
                ))}
              </ul>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Skills;
