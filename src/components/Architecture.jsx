
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Database,
  Code2,
  Cloud,
  Layers,
  Workflow,
  BarChart3,
  ArrowDown,
  Server,
  Table2,
  ShieldCheck
} from "lucide-react";

const pipelines = {
  aws: {
    title: "AWS Batch Data Lakehouse",
    description:
      "REST API ingestion, cloud object storage, distributed transformation and analytical querying.",

    color: "#F59E0B",

    stages: [
      {
        name: "Source",
        service: "DummyJSON REST API",
        detail: "Product, user and cart data",
        icon: Database
      },
      {
        name: "Extraction",
        service: "Python",
        detail: "Batch API extraction",
        icon: Code2
      },
      {
        name: "Bronze",
        service: "Amazon S3",
        detail: "Raw JSON datasets",
        icon: Cloud
      },
      {
        name: "Silver",
        service: "AWS Glue + PySpark",
        detail: "Cleaning, transformation and deduplication",
        icon: Layers
      },
      {
        name: "Gold",
        service: "AWS Glue + PySpark",
        detail: "Business-ready analytical datasets",
        icon: BarChart3
      },
      {
        name: "Catalog",
        service: "AWS Glue Data Catalog",
        detail: "Structured dataset metadata",
        icon: Table2
      },
      {
        name: "Analytics",
        service: "Amazon Athena",
        detail: "SQL-based data analysis",
        icon: Database
      }
    ]
  },

  retail: {
    title: "Retail Analytics ELT Pipeline",
    description:
      "A modern ELT architecture that moves data from a local PostgreSQL source into Snowflake for transformation and analytics.",

    color: "#43D9D0",

    stages: [
      {
        name: "Source",
        service: "Local PostgreSQL",
        detail: "Local source database: customers, products, orders, order items and payments",
        icon: Database
      },
      {
        name: "Ingestion",
        service: "Python + dlt",
        detail: "updated_at watermark, batch loading and merge upserts",
        icon: Code2
      },
      {
        name: "Warehouse",
        service: "Snowflake RAW",
        detail: "Raw source datasets",
        icon: Cloud
      },
      {
        name: "Transformation",
        service: "dbt Staging",
        detail: "Data cleaning and SQL transformations",
        icon: Layers
      },
      {
        name: "History",
        service: "SCD Type 2 Snapshots",
        detail: "Historical customer change tracking",
        icon: Workflow
      },
      {
        name: "Analytics",
        service: "Dimensional Marts",
        detail: "Dimensions and fact tables",
        icon: BarChart3
      },
      {
        name: "Orchestration",
        service: "Apache Airflow",
        detail: "DAG dependencies, retries and batch orchestration",
        icon: Workflow
      }
    ]
  }
};

export default function Architecture() {
  const [activePipeline, setActivePipeline] = useState("aws");

  const pipeline = pipelines[activePipeline];

  return (
    <section id="architecture" className="section architecture-section">
      <div className="container">

        <div className="section-heading">
          <p className="eyebrow">04 / SYSTEM DESIGN</p>

          <h2 className="section-title">
            Inside the <span className="gradient-text">Data Pipeline</span>
          </h2>

          <p className="section-description">
            Explore the architecture, technologies and data
            transformation stages behind my featured projects.
          </p>
        </div>

        <div className="architecture-tabs">
          <button
            className={activePipeline === "aws" ? "architecture-tab active" : "architecture-tab"}
            onClick={() => setActivePipeline("aws")}
          >
            <Cloud size={17} />
            AWS Lakehouse
          </button>

          <button
            className={activePipeline === "retail" ? "architecture-tab active" : "architecture-tab"}
            onClick={() => setActivePipeline("retail")}
          >
            <Database size={17} />
            Retail Analytics
          </button>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activePipeline}
            className="architecture-panel card"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
          >
            <div className="architecture-panel-header">
              <div>
                <p className="eyebrow">PIPELINE OVERVIEW</p>
                <h3>{pipeline.title}</h3>
                <p>{pipeline.description}</p>
              </div>

              <div
                className="architecture-count"
                style={{ color: pipeline.color }}
              >
                {pipeline.stages.length}
                <span>Stages</span>
              </div>
            </div>

            <div className="pipeline-flow">
              {pipeline.stages.map((stage, index) => {
                const Icon = stage.icon;

                return (
                  <div className="pipeline-step" key={stage.name}>
                    <motion.div
                      className="pipeline-node"
                      whileHover={{ scale: 1.025, x: 4 }}
                      style={{
                        "--pipeline-color": pipeline.color
                      }}
                    >
                      <div className="pipeline-number">
                        {String(index + 1).padStart(2, "0")}
                      </div>

                      <div className="pipeline-icon">
                        <Icon size={23} />
                      </div>

                      <div className="pipeline-info">
                        <span>{stage.name}</span>
                        <strong>{stage.service}</strong>
                        <p>{stage.detail}</p>
                      </div>

                      <ShieldCheck
                        size={17}
                        className="pipeline-check"
                      />
                    </motion.div>

                    {index !== pipeline.stages.length - 1 && (
                      <div className="pipeline-connector">
                        <span></span>
                        <ArrowDown size={17} />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="architecture-footer">
          <Server size={18} />
          <p>
            Architecture visualisation of the project design.
            Explore individual project details for technologies
            and implementation highlights.
          </p>
        </div>

      </div>
    </section>
  );
}
