
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { skillCategories, skills } from "../data/skills";

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredSkills =
    activeCategory === "All"
      ? skills
      : skills.filter(
          (skill) => skill.category === activeCategory
        );

  return (
    <section id="skills" className="section skills-section">
      <div className="container">
        <div className="section-heading">
          <p className="eyebrow">02 / TECH STACK</p>
          <h2 className="section-title">
            Technologies I <span className="gradient-text">Work With</span>
          </h2>
          <p className="section-description">
            A collection of technologies across programming,
            databases, cloud platforms, big data and modern
            data engineering tools.
          </p>
        </div>

        <div className="skill-filters">
          {skillCategories.map((category) => (
            <button
              key={category}
              className={
                activeCategory === category
                  ? "skill-filter active"
                  : "skill-filter"
              }
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <motion.div layout className="skills-grid">
          <AnimatePresence mode="popLayout">
            {filteredSkills.map((skill) => {
              const Icon = skill.icon;

              return (
                <motion.div
                  layout
                  key={skill.name}
                  initial={{ opacity: 0, scale: 0.85 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.85 }}
                  transition={{ duration: 0.2 }}
                  className="skill-card card"
                >
                  <div
                    className="skill-icon"
                    style={{ color: skill.color }}
                  >
                    <Icon size={27} strokeWidth={1.8} />
                  </div>

                  <div className="skill-name">
                    {skill.name}
                  </div>

                  <div className="skill-category">
                    {skill.category}
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        <p className="skills-note">
          Technologies represent a combination of professional
          experience, practical project implementation and
          technical knowledge.
        </p>
      </div>
    </section>
  );
}
