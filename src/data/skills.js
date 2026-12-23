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
  BarChart3
} from "lucide-react";

export const skillCategories = [
  "All",
  "Programming & Querying",
  "Data Engineering",
  "Cloud & Data Platforms",
  "Databases & Warehousing",
  "Big Data & Tools"
];

export const skills = [
  // Programming & Querying
  { name: "Python", category: "Programming & Querying", icon: Code2, color: "#3776AB" },
  { name: "SQL", category: "Programming & Querying", icon: Database, color: "#38BDF8" },
  { name: "PySpark", category: "Programming & Querying", icon: Zap, color: "#F59E0B" },
  { name: "Pandas", category: "Programming & Querying", icon: Table2, color: "#A78BFA" },

  // Data Engineering
  { name: "Apache Spark", category: "Data Engineering", icon: Zap, color: "#F59E0B" },
  { name: "Apache Airflow", category: "Data Engineering", icon: Workflow, color: "#43D9D0" },
  { name: "dbt", category: "Data Engineering", icon: Layers, color: "#F59E0B" },
  { name: "dlt", category: "Data Engineering", icon: Database, color: "#43D9D0" },
  { name: "ETL / ELT", category: "Data Engineering", icon: Workflow, color: "#43D9D0" },
  { name: "Medallion Architecture", category: "Data Engineering", icon: Layers, color: "#43D9D0" },

  // Cloud & Data Platforms
  { name: "Amazon S3", category: "Cloud & Data Platforms", icon: Cloud, color: "#F59E0B" },
  { name: "AWS Glue", category: "Cloud & Data Platforms", icon: Workflow, color: "#F59E0B" },
  { name: "Glue Data Catalog", category: "Cloud & Data Platforms", icon: Database, color: "#F59E0B" },
  { name: "Amazon Athena", category: "Cloud & Data Platforms", icon: BarChart3, color: "#F59E0B" },
  { name: "Amazon EC2", category: "Cloud & Data Platforms", icon: Server, color: "#F59E0B" },
  { name: "AWS IAM", category: "Cloud & Data Platforms", icon: ShieldCheck, color: "#F59E0B" },
  { name: "Snowflake", category: "Cloud & Data Platforms", icon: HardDrive, color: "#38BDF8" },

  // Databases & Warehousing
  { name: "PostgreSQL", category: "Databases & Warehousing", icon: Database, color: "#60A5FA" },
  { name: "MySQL", category: "Databases & Warehousing", icon: Database, color: "#F59E0B" },
  { name: "Star Schema", category: "Databases & Warehousing", icon: Table2, color: "#43D9D0" },
  { name: "SCD Type 2", category: "Databases & Warehousing", icon: GitBranch, color: "#43D9D0" },
  { name: "Parquet", category: "Databases & Warehousing", icon: HardDrive, color: "#A78BFA" },

  // Big Data & Tools
  { name: "Hadoop", category: "Big Data & Tools", icon: Server, color: "#FBBF24" },
  { name: "HDFS", category: "Big Data & Tools", icon: HardDrive, color: "#FBBF24" },
  { name: "YARN", category: "Big Data & Tools", icon: Workflow, color: "#FBBF24" },
  { name: "Linux", category: "Big Data & Tools", icon: Terminal, color: "#AABBD0" },
  { name: "Docker", category: "Big Data & Tools", icon: Container, color: "#2496ED" },
  { name: "Git", category: "Big Data & Tools", icon: GitBranch, color: "#F05032" },
  { name: "GitHub", category: "Big Data & Tools", icon: Code2, color: "#AABBD0" }
];
