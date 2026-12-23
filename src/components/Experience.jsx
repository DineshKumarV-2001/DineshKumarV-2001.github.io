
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
    description:
      "Work with data extraction operations, PostgreSQL datasets, data validation and Linux-based workflows.",
    responsibilities: [
      "Configure internal extraction workflows using XML and JSON selectors.",
      "Query and filter large datasets using PostgreSQL, joins, subqueries and temporary tables.",
      "Export processed datasets using PostgreSQL COPY commands.",
      "Monitor extraction logs, investigate failed URLs and coordinate reruns.",
      "Perform null validation, duplicate identification and field-level quality checks.",
      "Prepare extraction status and field-level reporting.",
      "Manage task-specific tool builds and Java runtime configurations."
    ],
    technologies: ["PostgreSQL", "SQL", "Linux", "XML", "JSON", "CSV"]
  },
  {
    role: "Data Augmentor",
    company: "Zoho",
    period: "August 2022 – April 2024",
    type: "Professional Experience",
    icon: BriefcaseBusiness,
    current: false,
    description:
      "Contributed to data augmentation activities and data-related operational work.",
    responsibilities: [
      "Supported data augmentation and data-focused operational activities.",
      "Contributed to preparing and improving business information."
    ],
    technologies: ["Data Augmentation", "Data Operations"]
  },
  {
    role: "Data Consultant",
    company: "Internship",
    period: "April 2022 – August 2022",
    type: "Internship",
    icon: BriefcaseBusiness,
    current: false,
    description:
      "Started professional experience in a data consulting role.",
    responsibilities: [
      "Gained initial professional exposure to data-related work and business information."
    ],
    technologies: ["Data Consulting"]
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
            Building on more than four years of experience
            across data operations, processing and data quality.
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
            <p>S.I.V.E.T College · Computer Science · May 2019 – August 2022</p>
            <span>Score: 8.27 CGPA · Overall Percentage: 79.54%</span>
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
