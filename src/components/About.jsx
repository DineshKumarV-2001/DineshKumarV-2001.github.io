
import { motion } from "framer-motion";
import {
  Database,
  Workflow,
  ShieldCheck,
  Cloud,
  Code2,
  GraduationCap
} from "lucide-react";

const highlights = [
  {
    icon: Database,
    title: "Data Operations",
    description:
      "Experience working with large datasets, PostgreSQL, SQL queries and data processing workflows."
  },
  {
    icon: ShieldCheck,
    title: "Data Quality",
    description:
      "Experience checking missing attributes, duplicate records and field-level consistency, and preparing validation reports."
  },
  {
    icon: Workflow,
    title: "Data Engineering",
    description:
      "Building batch pipelines, transforming raw datasets and organizing data into analytical layers."
  },
  {
    icon: Cloud,
    title: "Cloud Data Platforms",
    description:
      "Practical AWS implementation using S3, Glue, PySpark, Glue Data Catalog and Athena."
  }
];

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <div className="section-heading">
          <p className="eyebrow">01 / ABOUT ME</p>
          <h2 className="section-title">
            Data Processing &{" "}
            <span className="gradient-text">Data Engineering</span>
          </h2>
          <p className="section-description">
            Data Engineer with 4.5+ years of experience in business data processing, Python (Pandas), SQL transformations, data cleansing and quality validation, complemented by hands-on cloud data engineering projects.
          </p>
        </div>

        <div className="about-layout">
          <motion.div
            className="about-story card"
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="about-icon">
              <Code2 size={25} />
            </div>

            <h3>My Journey</h3>

            <p>
              I am Dinesh Kumar, a Data Engineer with 4.5+ years of experience processing structured business datasets, applying business rules, performing database operations and preparing reliable data for downstream applications.
            </p>

            <p>
              My professional experience centres on Python (Pandas) data processing, SQL transformations, data cleansing, deduplication, business-rule classification and PostgreSQL-based data preparation.
            </p>

            <p>
              I have extended this foundation through two data engineering projects: an AWS batch data lakehouse using S3, Glue, PySpark and Athena, and a retail ELT pipeline using PostgreSQL, dlt, Snowflake, dbt and Apache Airflow.
            </p>

            <p>
              My focus is on reliable data pipelines, incremental ELT, scalable transformations, dimensional data modeling and workflow orchestration.
            </p>

            <div className="about-education">
              <GraduationCap size={20} />
              <div>
                <strong>BCA — Computer Applications</strong>
                <span>S.I.V.E.T College</span>
              </div>
            </div>
          </motion.div>

          <div className="about-highlights">
            {highlights.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.title}
                  className="about-highlight card"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <div className="highlight-icon">
                    <Icon size={22} />
                  </div>

                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
