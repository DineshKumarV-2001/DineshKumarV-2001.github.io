
import { useState } from "react";
import {
  Menu,
  X,
  Sun,
  Moon,
  Download,
  Github
} from "lucide-react";

const links = [
  ["Home", "home"],
  ["About", "about"],
  ["Skills", "skills"],
  ["Projects", "projects"],
  ["Architecture", "architecture"],
  ["Experience", "experience"],
  ["Certifications", "certifications"],
  ["Contact", "contact"]
];

const resumeUrl = "/documents/Dinesh_Kumar_Data_Engineer_Resume.pdf";

export default function Navbar({ darkMode, setDarkMode }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="navbar">
      <div className="nav-inner container">
        <a href="#home" className="brand">
          <span className="brand-mark">DK</span>
        </a>

        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          {links.map(([label, id]) => (
            <a
              key={id}
              href={`#${id}`}
              onClick={() => setMenuOpen(false)}
            >
              {label}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <button
            className="icon-button"
            onClick={() => setDarkMode(!darkMode)}
            aria-label="Toggle theme"
          >
            {darkMode ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          <a
            href="https://github.com/DineshKumarV-2001"
            target="_blank"
            rel="noreferrer"
            className="nav-github"
            aria-label="GitHub profile"
          >
            <Github size={18} />
          </a>

          <a
            href={resumeUrl}
            target="_blank"
            rel="noreferrer"
            className="btn btn-primary nav-resume"
          >
            <Download size={15} />
            Resume
          </a>

          <button
            className="menu-button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  );
}
