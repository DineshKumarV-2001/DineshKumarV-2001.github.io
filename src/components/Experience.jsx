
import { motion } from "framer-motion";
import {
  BriefcaseBusiness,
  GraduationCap,
  Database,
  Award,
  CalendarDays,
  MapPin
} from "lucide-react";

const experience = [
  {
    role: "Data Associate",
    company: "WebAmigo Technologies",
    period: "May 2024 – Present",
    type: "Professional Experience",
    icon: Database,
    current: true,
    description: "Build and support Python-based data ingestion and processing workflows, working with web sources, Pandas transformations and PostgreSQL datasets.",
    responsibilities: [
      "Built Python data ingestion pipelines using Requests and Playwright to crawl APIs and web sources curated by upstream research teams, extracting 50K–1M+ records monthly.",
      "Processed, cleaned, deduplicated and classified raw payloads in Pandas, applying dynamic business-rule priority tiering such as company-headcount segmentation before loading into PostgreSQL.",
      "Executed PostgreSQL COPY exports, joins and temporary-table validations to deliver filtered CSV slices into internal tools for downstream validation and enrichment teams."
    ],
    technologies: ["Python", "Requests", "Playwright", "Pandas", "PostgreSQL", "SQL"]
  },
  {
    role: "Data Augmentor",
    company: "Zoho",
    period: "Aug 2022 – Apr 2024",
    type: "Professional Experience",
    icon: BriefcaseBusiness,
    current: false,
    description: "Developed data extraction workflows and prepared structured business-directory datasets for downstream enrichment processes.",
    responsibilities: [
      "Built Python and Pandas extraction workflows to parse business-directory websites and APIs, transforming raw records into structured tables for PostgreSQL ingestion.",
      "Executed PostgreSQL reconciliation queries, row-count audits and CSV exports to deliver clean, validated datasets to internal enrichment tools within strict SLAs."
    ],
    technologies: ["Python", "Pandas", "PostgreSQL", "SQL", "REST APIs"]
  },
  {
    role: "Data Consultant Intern",
    company: "Zoho",
    period: "Apr 2022 – Aug 2022",
    type: "Internship",
    icon: BriefcaseBusiness,
    current: false,
    description: "Started professional experience working with business-directory data and data quality workflows.",
    responsibilities: [
      "Extracted, cleaned and validated business-directory data using Python, Pandas and SQL; subsequently converted to a full-time Data Augmentor role."
    ],
    technologies: ["Python", "Pandas", "SQL", "Data Validation"]
  }
];

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container">

        <div className="section-heading">
          <p className="eyebrow">05 / CAREER JOURNEY</p>
          <h2 className="section-title">
            Professional <span className="gradient-text">Experience</span>
          </h2>
          <p className="section-description">
            4+ years of experience in data ingestion, processing, PostgreSQL
            workflows and data quality across professional roles.
          </p>
        </div>

        <div className="timeline">
          {experience.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.role + item.company}
                className="timeline-item"
                initial={{ opacity: 0, x: -25 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
              >
                <div className="timeline-marker">
                  <Icon size={19} />
                </div>

                <div className="timeline-card card">
                  <div className="timeline-top">
                    <div>
                      <span className="timeline-type">{item.type}</span>
                      <h3>{item.role}</h3>
                      <h4>{item.company}</h4>
                    </div>

                    {item.current && (
                      <span className="current-badge">Current</span>
                    )}
                  </div>

                  <div className="timeline-date">
                    <CalendarDays size={14} />
                    {item.period}
                  </div>

                  <p className="timeline-description">
                    {item.description}
                  </p>

                  <ul className="timeline-list">
                    {item.responsibilities.map((responsibility) => (
                      <li key={responsibility}>{responsibility}</li>
                    ))}
                  </ul>

                  <div className="timeline-tech">
                    {item.technologies.map((technology) => (
                      <span key={technology}>{technology}</span>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        <div className="education-card card">
          <div className="education-icon">
            <GraduationCap size={25} />
          </div>

          <div>
            <p className="eyebrow">EDUCATION</p>
            <h3>Bachelor of Computer Applications (BCA)</h3>
            <p>S.I.V.E.T. College · 2019–2022</p>
            <span>CGPA: 8.04</span>
          </div>
        </div>

        <div className="education-card card">
          <div className="education-icon">
            <Award size={25} />
          </div>

          <div>
            <p className="eyebrow">PROFESSIONAL TRAINING</p>
            <h3>Data Engineering Course</h3>
            <p>FITA Academy · Tambaram, Chennai</p>
            <span>Completed November 2026 · Certificate awarded</span>
          </div>
        </div>

      </div>
    </section>
  );
}
