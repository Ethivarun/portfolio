import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Story from "./components/Story";
import Doors from "./components/Doors";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import LampCord from "./components/LampCord";
import ChatbotPopup from "./aichatbot/ChatbotPopup";
import Room from "./components/Room";
import useReveal from "./hooks/useReveal";
import useRoom from "./hooks/useRoom";
import { Intro, ScrollProgress } from "./components/Cinematic";

import "./App.css";

function App() {
  useReveal();
  const room = useRoom(); // which door we are behind, if any

  return (
    <>
      <Intro />
      <div className="home" inert={Boolean(room)}>
        <ScrollProgress />
        <Navbar />
        <LampCord />
        <main>
          <Hero />
          <About />
          <Story />
          <Doors room={room} />
          <Skills />
          <Projects />
          <Contact />
        </main>
        <Footer />
      </div>
      <Room slug={room} />
      <ChatbotPopup />
    </>
  );
}

export default App;
