
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Github,
  ArrowUpRight,
  X,
  Database,
  Layers,
  Workflow,
  ExternalLink,
  CheckCircle2
} from "lucide-react";
import { projects } from "../data/projects";

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section id="projects" className="section">
      <div className="container">

        <div className="section-heading">
          <p className="eyebrow">03 / FEATURED WORK</p>

          <h2 className="section-title">
            Projects That <span className="gradient-text">Build Impact</span>
          </h2>

          <p className="section-description">
            Practical data engineering projects demonstrating
            batch ingestion, AWS lakehouse architecture, incremental ELT,
            dimensional modeling and workflow orchestration.
          </p>
        </div>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <motion.article
              key={project.id}
              className="project-card card"
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
            >
              <div
                className="project-visual"
                style={{
                  "--project-color": project.color
                }}
              >
                <div className="project-visual-top">
                  <span>{project.number} / PROJECT</span>
                  <span>{project.category}</span>
                </div>

                <div className="project-visual-icon">
                  {project.id === 1
                    ? <Database size={62} />
                    : <Workflow size={62} />}
                </div>

                <div className="project-visual-label">
                  {project.type}
                </div>
              </div>

              <div className="project-content">
                <p className="project-subtitle">
                  {project.subtitle}
                </p>

                <h3>{project.title}</h3>

                <p className="project-description">
                  {project.description}
                </p>

                <div className="project-tech">
                  {project.technologies.slice(0, 5).map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                  {project.technologies.length > 5 && (
                    <span>+{project.technologies.length - 5} more</span>
                  )}
                </div>

                <div className="project-actions">
                  <button
                    className="btn btn-primary"
                    onClick={() => setSelectedProject(project)}
                  >
                    Explore Project <ArrowUpRight size={16} />
                  </button>

                  <a
                    className="project-github"
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Open GitHub repository"
                  >
                    <Github size={20} />
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        <AnimatePresence>
          {selectedProject && (
            <motion.div
              className="project-modal-overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
            >
              <motion.div
                className="project-modal"
                initial={{ opacity: 0, y: 35, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 25 }}
                onClick={(event) => event.stopPropagation()}
              >
                <div className="modal-header">
                  <div>
                    <p className="eyebrow">
                      PROJECT {selectedProject.number}
                    </p>
                    <h2>{selectedProject.title}</h2>
                  </div>

                  <button
                    className="modal-close"
                    onClick={() => setSelectedProject(null)}
                    aria-label="Close project details"
                  >
                    <X />
                  </button>
                </div>

                <p className="modal-description">
                  {selectedProject.description}
                </p>

                <div className="modal-block">
                  <h3><Database size={17} /> Business Purpose</h3>
                  <p>{selectedProject.businessPurpose}</p>
                </div>

                <div className="modal-block">
                  <h3><Layers size={17} /> Pipeline Architecture</h3>

                  <div className="modal-architecture">
                    {selectedProject.architecture.map((stage, index) => (
                      <div key={stage} className="modal-stage">
                        <span>{String(index + 1).padStart(2, "0")}</span>
                        <strong>{stage}</strong>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="modal-block">
                  <h3><Workflow size={17} /> Implementation Highlights</h3>

                  <ul className="feature-list">
                    {selectedProject.features.map((feature) => (
                      <li key={feature}>
                        <CheckCircle2 size={16} />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="modal-block">
                  <h3>Technology Stack</h3>
                  <div className="project-tech modal-tech">
                    {selectedProject.technologies.map((tech) => (
                      <span key={tech}>{tech}</span>
                    ))}
                  </div>
                </div>

                <div className="modal-block">
                  <h3>Designed Outcomes</h3>
                  <ul className="feature-list">
                    {selectedProject.outcomes.map((outcome) => (
                      <li key={outcome}>
                        <CheckCircle2 size={16} />
                        {outcome}
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href={selectedProject.github}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-primary modal-github"
                >
                  <Github size={17} />
                  Explore on GitHub
                  <ExternalLink size={15} />
                </a>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
