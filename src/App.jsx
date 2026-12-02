
import { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Architecture from "./components/Architecture";
import Experience from "./components/Experience";
import Contact from "./components/Contact";
import Certifications from "./components/Certifications";

export default function App() {
  const [darkMode, setDarkMode] = useState(true);

  return (
    <div className={darkMode ? "app dark" : "app light"}>
      <Navbar
        darkMode={darkMode}
        setDarkMode={setDarkMode}
      />

      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Architecture />
        <Experience />
        <Certifications />
        <Contact />
      </main>

      <footer className="footer">
        <p>
          © {new Date().getFullYear()} Dinesh Kumar.
          Built with React, curiosity and a passion for Data Engineering.
        </p>
        <a href="#home">Back to top ↑</a>
      </footer>
    </div>
  );
}
