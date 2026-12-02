
import {
  Code2,
  Database,
  Cloud,
  Server,
  Workflow,
  Terminal,
  GitBranch,
  Container,
  ShieldCheck,
  Layers,
  Zap,
  Table2,
  HardDrive,
  ChartNoAxesCombined
} from "lucide-react";

export const skillCategories = [
  "All",
  "Programming",
  "Databases",
  "AWS",
  "GCP",
  "Big Data",
  "Data Engineering",
  "Tools",
  "Methodology"
];

export const skills = [
  // Programming
  { name: "Python", category: "Programming", icon: Code2, color: "#3776AB" },
  { name: "SQL", category: "Programming", icon: Database, color: "#38BDF8" },
  { name: "PySpark", category: "Programming", icon: Zap, color: "#F59E0B" },
  { name: "Pandas", category: "Programming", icon: Table2, color: "#A78BFA" },

  // Databases
  { name: "PostgreSQL", category: "Databases", icon: Database, color: "#60A5FA" },
  { name: "MySQL", category: "Databases", icon: Database, color: "#F59E0B" },
  { name: "Snowflake", category: "Databases", icon: HardDrive, color: "#38BDF8" },

  // AWS
  { name: "Amazon S3", category: "AWS", icon: Cloud, color: "#F59E0B" },
  { name: "AWS Glue", category: "AWS", icon: Workflow, color: "#F59E0B" },
  { name: "Glue Data Catalog", category: "AWS", icon: Database, color: "#F59E0B" },
  { name: "Amazon Athena", category: "AWS", icon: ChartNoAxesCombined, color: "#F59E0B" },
  { name: "Amazon EC2", category: "AWS", icon: Server, color: "#F59E0B" },
  { name: "AWS IAM", category: "AWS", icon: ShieldCheck, color: "#F59E0B" },

  // GCP
  { name: "Google Cloud Storage", category: "GCP", icon: Cloud, color: "#4285F4" },
  { name: "BigQuery", category: "GCP", icon: Database, color: "#4285F4" },
  { name: "Dataproc", category: "GCP", icon: Server, color: "#4285F4" },
  { name: "Cloud Composer", category: "GCP", icon: Workflow, color: "#4285F4" },

  // Big Data
  { name: "Apache Spark", category: "Big Data", icon: Zap, color: "#F59E0B" },
  { name: "Hadoop HDFS", category: "Big Data", icon: HardDrive, color: "#FBBF24" },
  { name: "YARN", category: "Big Data", icon: Workflow, color: "#FBBF24" },

  // Data Engineering
  { name: "ETL / ELT", category: "Data Engineering", icon: Workflow, color: "#43D9D0" },
  { name: "Batch Processing", category: "Data Engineering", icon: Layers, color: "#43D9D0" },
  { name: "Data Lakehouse", category: "Data Engineering", icon: Database, color: "#43D9D0" },
  { name: "Apache Airflow", category: "Data Engineering", icon: Workflow, color: "#43D9D0" },
  { name: "dlt", category: "Data Engineering", icon: Database, color: "#43D9D0" },
  { name: "dbt", category: "Data Engineering", icon: Layers, color: "#F59E0B" },
  { name: "Data Modelling", category: "Data Engineering", icon: Table2, color: "#43D9D0" },
  { name: "SCD Type 2", category: "Data Engineering", icon: GitBranch, color: "#43D9D0" },
  { name: "Data Quality", category: "Data Engineering", icon: ShieldCheck, color: "#43D9D0" },

  // Tools
  { name: "Linux", category: "Tools", icon: Terminal, color: "#AABBD0" },
  { name: "Docker", category: "Tools", icon: Container, color: "#2496ED" },
  { name: "Git", category: "Tools", icon: GitBranch, color: "#F05032" },
  { name: "GitHub", category: "Tools", icon: Code2, color: "#AABBD0" },
  { name: "Agile", category: "Methodology", icon: Workflow, color: "#A78BFA" }
];
