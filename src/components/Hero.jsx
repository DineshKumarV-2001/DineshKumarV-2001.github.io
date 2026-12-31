
import { motion } from "framer-motion";
import {
  ArrowRight,
  Github,
  Linkedin,
  Mail,
  Database,
  Cloud,
  Code2,
  Terminal,
  FileText,
  Download
} from "lucide-react";

const technologies = [
  { name: "Python", icon: Code2 },
  { name: "SQL", icon: Database },
  { name: "AWS", icon: Cloud },
  { name: "PySpark", icon: Terminal }
];

const resumeUrl = "/documents/Dinesh_Kumar_Data_Engineer_Resume.pdf";

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="container hero-layout">

        <motion.div
          className="hero-content"
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="availability">
            <span className="status-dot"></span>
            DATA ENGINEER · IMMEDIATE JOINER
          </div>

          <p className="hero-greeting">Hello, I'm</p>

          <h1>
            Dinesh <span className="gradient-text">Kumar.</span>
          </h1>

          <h2>
            Data Engineer building
            <br />
            <span className="gradient-text">
              Cloud Data Solutions.
            </span>
          </h2>

          <p className="hero-description">
            Data Engineer with 4.5+ years of experience in business data processing, Python (Pandas), SQL transformations and PostgreSQL workflows. I build cloud data engineering projects with AWS, Snowflake, PySpark, dlt, dbt and Apache Airflow.
          </p>

          <div className="hero-tags">
            {technologies.map((tech) => {
              const Icon = tech.icon;
              return (
                <span key={tech.name} className="hero-tag">
                  <Icon size={15} />
                  {tech.name}
                </span>
              );
            })}
          </div>

          <div className="hero-buttons">
            <a href="#projects" className="btn btn-primary">
              Explore Projects <ArrowRight size={17} />
            </a>

            <a href="#contact" className="btn btn-outline">
              Contact Me
            </a>
          </div>

          <div className="hero-buttons">
            <a
              href={resumeUrl}
              target="_blank"
              rel="noreferrer"
              className="btn btn-outline"
            >
              <FileText size={17} />
              View Resume
            </a>

            <a
              href={resumeUrl}
              download="Dinesh_Kumar_Data_Engineer_Resume.pdf"
              className="btn btn-primary"
            >
              <Download size={17} />
              Download Resume
            </a>
          </div>

          <div className="hero-socials">
            <a
              href="https://github.com/DineshKumarV-2001"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
            >
              <Github />
            </a>

            <a
              href="https://linkedin.com/in/dineshkumar-vinothkumar/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <Linkedin />
            </a>

            <a href="mailto:dineshkumar21sep@gmail.com" aria-label="Email">
              <Mail />
            </a>
          </div>
        </motion.div>

        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
        >
          <div className="visual-glow"></div>

          <div className="terminal-window">
            <div className="terminal-header">
              <div className="terminal-dots">
                <i></i><i></i><i></i>
              </div>
              <span>data_pipeline.py</span>
            </div>

            <div className="terminal-code">
              <p><span className="code-purple">class</span> <span className="code-blue">DataEngineer</span>:</p>
              <p className="indent"><span className="code-purple">def</span> <span className="code-green">build_pipeline</span>(self):</p>
              <p className="indent2">source = <span className="code-orange">"REST API"</span></p>
              <p className="indent2">extract = <span className="code-blue">Python</span>()</p>
              <p className="indent2">storage = <span className="code-orange">"Amazon S3"</span></p>
              <p className="indent2">transform = <span className="code-blue">"PySpark"</span></p>
              <p className="indent2"><span className="code-purple">return</span> <span className="code-green">"Analytics Ready"</span></p>
              <br />
              <p className="terminal-success">
                ✓ Pipeline architecture initialized
              </p>
              <p className="terminal-cursor">▌</p>
            </div>
          </div>

          <div className="floating-chip chip-one">
            <Database size={17} /> PostgreSQL
          </div>

          <div className="floating-chip chip-two">
            <Cloud size={17} /> AWS Cloud
          </div>
        </motion.div>
      </div>

      <div className="hero-stats container">
        <div>
          <strong>4.5+</strong>
          <span>Years of Professional Experience</span>
        </div>
        <div>
          <strong>02</strong>
          <span>Completed Data Projects</span>
        </div>
        <div>
          <strong>02</strong>
          <span>Featured Projects</span>
        </div>
        <div>
          <strong>DE</strong>
          <span>Career Focus</span>
        </div>
      </div>
    </section>
  );
}
