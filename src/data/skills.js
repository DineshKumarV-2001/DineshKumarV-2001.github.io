import {
  Code2, Database, Cloud, Workflow, Terminal, GitBranch,
  ShieldCheck, Layers, Zap, Table2, HardDrive, BarChart3
} from "lucide-react";

export const skillCategories = [
  "All",
  "Programming & Querying",
  "Data Engineering & ELT",
  "Databases & Warehousing",
  "Big Data & Orchestration",
  "Cloud Platforms",
  "DevOps & Tools"
];

export const skills = [
  { name: "Python", category: "Programming & Querying", icon: Code2, color: "#3776AB" },
  { name: "SQL", category: "Programming & Querying", icon: Database, color: "#38BDF8" },
  { name: "PySpark", category: "Programming & Querying", icon: Zap, color: "#F59E0B" },
  { name: "Pandas", category: "Programming & Querying", icon: Table2, color: "#A78BFA" },

  { name: "dbt", category: "Data Engineering & ELT", icon: Layers, color: "#F59E0B" },
  { name: "dlt", category: "Data Engineering & ELT", icon: Database, color: "#43D9D0" },
  { name: "Medallion Architecture", category: "Data Engineering & ELT", icon: Layers, color: "#43D9D0" },

  { name: "PostgreSQL", category: "Databases & Warehousing", icon: Database, color: "#60A5FA" },
  { name: "Snowflake", category: "Databases & Warehousing", icon: HardDrive, color: "#38BDF8" },
  { name: "Data Modeling", category: "Databases & Warehousing", icon: Table2, color: "#43D9D0" },
  { name: "SCD Type 1 & 2", category: "Databases & Warehousing", icon: GitBranch, color: "#43D9D0" },

  { name: "Apache Spark", category: "Big Data & Orchestration", icon: Zap, color: "#F59E0B" },
  { name: "Apache Airflow", category: "Big Data & Orchestration", icon: Workflow, color: "#43D9D0" },

  { name: "Amazon S3", category: "Cloud Platforms", icon: Cloud, color: "#F59E0B" },
  { name: "AWS Glue", category: "Cloud Platforms", icon: Workflow, color: "#F59E0B" },
  { name: "Amazon Athena", category: "Cloud Platforms", icon: BarChart3, color: "#F59E0B" },
  { name: "AWS IAM", category: "Cloud Platforms", icon: ShieldCheck, color: "#F59E0B" },

  { name: "Linux", category: "DevOps & Tools", icon: Terminal, color: "#AABBD0" },
  { name: "Git", category: "DevOps & Tools", icon: GitBranch, color: "#F05032" },
  { name: "GitHub", category: "DevOps & Tools", icon: Code2, color: "#AABBD0" }
];
