import {
  Code2, Database, Cloud, Server, Workflow, Terminal, GitBranch,
  ShieldCheck, Layers, Zap, Table2, HardDrive, BarChart3, Globe,
  FileCode2, SearchCode
} from "lucide-react";

export const skillCategories = [
  "All",
  "Programming & Querying",
  "Data Extraction",
  "Data Engineering",
  "Cloud & Data Platforms",
  "Databases & Warehousing",
  "Big Data & Tools"
];

export const skills = [
  { name: "Python", category: "Programming & Querying", icon: Code2, color: "#3776AB" },
  { name: "SQL", category: "Programming & Querying", icon: Database, color: "#38BDF8" },
  { name: "PySpark", category: "Programming & Querying", icon: Zap, color: "#F59E0B" },
  { name: "Pandas", category: "Programming & Querying", icon: Table2, color: "#A78BFA" },

  { name: "Requests", category: "Data Extraction", icon: Globe, color: "#43D9D0" },
  { name: "Playwright", category: "Data Extraction", icon: SearchCode, color: "#45BA75" },
  { name: "REST APIs", category: "Data Extraction", icon: Code2, color: "#38BDF8" },
  { name: "Web Scraping", category: "Data Extraction", icon: FileCode2, color: "#A78BFA" },

  { name: "Apache Spark", category: "Data Engineering", icon: Zap, color: "#F59E0B" },
  { name: "Apache Airflow", category: "Data Engineering", icon: Workflow, color: "#43D9D0" },
  { name: "dbt", category: "Data Engineering", icon: Layers, color: "#F59E0B" },
  { name: "dlt", category: "Data Engineering", icon: Database, color: "#43D9D0" },
  { name: "ETL / ELT", category: "Data Engineering", icon: Workflow, color: "#43D9D0" },
  { name: "Medallion Architecture", category: "Data Engineering", icon: Layers, color: "#43D9D0" },

  { name: "Amazon S3", category: "Cloud & Data Platforms", icon: Cloud, color: "#F59E0B" },
  { name: "AWS Glue", category: "Cloud & Data Platforms", icon: Workflow, color: "#F59E0B" },
  { name: "Glue Data Catalog", category: "Cloud & Data Platforms", icon: Database, color: "#F59E0B" },
  { name: "Amazon Athena", category: "Cloud & Data Platforms", icon: BarChart3, color: "#F59E0B" },
  { name: "Amazon EC2", category: "Cloud & Data Platforms", icon: Server, color: "#F59E0B" },
  { name: "AWS IAM", category: "Cloud & Data Platforms", icon: ShieldCheck, color: "#F59E0B" },
  { name: "Snowflake", category: "Cloud & Data Platforms", icon: HardDrive, color: "#38BDF8" },

  { name: "PostgreSQL", category: "Databases & Warehousing", icon: Database, color: "#60A5FA" },
  { name: "MySQL", category: "Databases & Warehousing", icon: Database, color: "#F59E0B" },
  { name: "Star Schema", category: "Databases & Warehousing", icon: Table2, color: "#43D9D0" },
  { name: "SCD Type 2", category: "Databases & Warehousing", icon: GitBranch, color: "#43D9D0" },
  { name: "Parquet", category: "Databases & Warehousing", icon: HardDrive, color: "#A78BFA" },

  { name: "Hadoop", category: "Big Data & Tools", icon: Server, color: "#FBBF24" },
  { name: "HDFS", category: "Big Data & Tools", icon: HardDrive, color: "#FBBF24" },
  { name: "YARN", category: "Big Data & Tools", icon: Workflow, color: "#FBBF24" },
  { name: "Linux", category: "Big Data & Tools", icon: Terminal, color: "#AABBD0" },
  { name: "Git", category: "Big Data & Tools", icon: GitBranch, color: "#F05032" },
  { name: "GitHub", category: "Big Data & Tools", icon: Code2, color: "#AABBD0" }
];
