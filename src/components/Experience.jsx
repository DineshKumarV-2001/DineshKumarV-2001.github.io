import { motion } from "framer-motion";
import { BriefcaseBusiness, GraduationCap, Database, Award, CalendarDays } from "lucide-react";

const experience = [
  {
    role: "Data Associate",
    company: "WebAmigo Technologies",
    period: "May 2024 – Dec 2026",
    type: "Professional Experience",
    icon: Database,
    responsibilities: [
      "Processed raw business-directory datasets received from upstream extraction teams using Python (Pandas) and PostgreSQL, applying memory-efficient chunking and SQL transformations to standardize, deduplicate and structure records for downstream enrichment.",
      "Implemented conditional enrichment logic in SQL and Pandas to classify business records into High, Mid and Low priority tiers based on critical attribute completeness, including employee count and revenue availability.",
      "Developed SQL queries using CTEs, temporary tables, window functions and multi-table joins to filter, segment and audit datasets against business rules.",
      "Performed bulk data exports and staging loads using PostgreSQL COPY and split CSV batches for internal enrichment applications and downstream teams."
    ],
    technologies: ["Python", "Pandas", "PostgreSQL", "SQL"]
  },
  {
    role: "Data Augmentor",
    company: "Zoho",
    period: "Aug 2022 – Apr 2024",
    type: "Professional Experience",
    icon: BriefcaseBusiness,
    responsibilities: [
      "Used PostgreSQL to query, filter, normalize and organize extracted business records into standardized relational formats.",
      "Audited datasets for missing attributes, duplicate entries and field-level consistency, preparing curated datasets and field-wise/status-based validation reports for downstream teams."
    ],
    technologies: ["PostgreSQL", "SQL", "Data Cleansing", "Data Quality"]
  },
  {
    role: "Data Consultant Intern",
    company: "Zoho",
    period: "Apr 2022 – Aug 2022",
    type: "Internship",
    icon: BriefcaseBusiness,
    responsibilities: [
      "Assisted with business-directory data collection, record verification and foundational SQL-based data cleaning to prepare structured datasets for downstream enrichment pipelines."
    ],
    technologies: ["SQL", "Dataset Preparation", "Data Validation"]
  }
];

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container">
        <div className="section-heading">
          <p className="eyebrow">05 / CAREER JOURNEY</p>
          <h2 className="section-title">Professional <span className="gradient-text">Experience</span></h2>
          <p className="section-description">4.5+ years of experience in business data processing, Python (Pandas), SQL transformations, data cleansing and quality validation.</p>
        </div>

        <div className="timeline">
          {experience.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div key={item.role + item.company} className="timeline-item"
                initial={{ opacity: 0, x: -25 }} whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }} transition={{ delay: index * 0.15 }}>
                <div className="timeline-marker"><Icon size={19} /></div>
                <div className="timeline-card card">
                  <div className="timeline-top"><div>
                    <span className="timeline-type">{item.type}</span>
                    <h3>{item.role}</h3><h4>{item.company}</h4>
                  </div></div>
                  <div className="timeline-date"><CalendarDays size={14} />{item.period}</div>
                  <ul className="timeline-list">{item.responsibilities.map((line) => <li key={line}>{line}</li>)}</ul>
                  <div className="timeline-tech">{item.technologies.map((technology) => <span key={technology}>{technology}</span>)}</div>
                </div>
              </motion.div>
            );
          })}
        </div>

        <div className="education-card card">
          <div className="education-icon"><GraduationCap size={25} /></div>
          <div><p className="eyebrow">EDUCATION</p><h3>Bachelor of Computer Applications (BCA)</h3><p>S.I.V.E.T. College · 2019–2022</p><span>CGPA: 8.04</span></div>
        </div>
        <div className="education-card card">
          <div className="education-icon"><Award size={25} /></div>
          <div><p className="eyebrow">PROFESSIONAL TRAINING</p><h3>Data Engineering Certification</h3><p>FITA Academy · Chennai</p><span>Completed November 2026</span></div>
        </div>
      </div>
    </section>
  );
}
