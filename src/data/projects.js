
export const projects = [
  {
    id: 1,
    number: "01",
    title: "Batch Data Lakehouse on AWS",
    subtitle: "Cloud Data Engineering | Batch ETL",
    category: "AWS CLOUD",
    featured: true,
    color: "#F59E0B",

    description:
      "A cloud-based batch data lakehouse that extracts REST API data, stores raw datasets in Amazon S3, transforms them with AWS Glue and PySpark, and provides analytical datasets through Amazon Athena.",

    businessPurpose:
      "Convert raw API data into structured analytical datasets for product, category and customer analysis.",

    source: "DummyJSON REST API",

    architecture: [
      "DummyJSON REST API",
      "Python Batch Extraction",
      "Amazon S3 - Bronze",
      "AWS Glue + PySpark - Silver",
      "AWS Glue + PySpark - Gold",
      "Glue Data Catalog",
      "Amazon Athena"
    ],

    technologies: [
      "Python",
      "REST API",
      "Amazon S3",
      "AWS Glue",
      "PySpark",
      "Glue Data Catalog",
      "Amazon Athena"
    ],

    features: [
      "Extracted product, user and cart datasets from a REST API using Python.",
      "Stored raw JSON datasets in Amazon S3 using a Bronze-layer structure.",
      "Cleaned, transformed and deduplicated data using AWS Glue and PySpark.",
      "Created structured Silver-layer datasets.",
      "Built Gold analytical datasets: product_performance, category_performance and customer_summary.",
      "Registered analytical datasets using AWS Glue Data Catalog.",
      "Queried processed datasets using Amazon Athena."
    ],

    outcomes: [
      "Structured analytical datasets",
      "Multi-layer data lakehouse",
      "SQL-based analytical access"
    ],

    github:
      "https://github.com/DineshKumarV-2001/aws-batch-lakehouse",

    type: "AWS Data Lakehouse"
  },

  {
    id: 2,
    number: "02",
    title: "Retail Analytics ELT Pipeline",
    subtitle: "Modern ELT | Data Warehouse Engineering",
    category: "MODERN DATA STACK",
    featured: true,
    color: "#43D9D0",

    description:
      "An incremental retail ELT pipeline that loads PostgreSQL source data into Snowflake using dlt and PyArrow, transforms it through layered dbt models, tracks historical changes with snapshots and orchestrates batch tasks using Apache Airflow.",

    businessPurpose:
      "Build a reliable analytical warehouse for retail sales, customer history, product performance and order analytics.",

    source: "Local PostgreSQL Retail Database",

    architecture: [
      "Local PostgreSQL",
      "Python + dlt + PyArrow",
      "Snowflake RAW",
      "dbt Staging",
      "SCD Type 2 Snapshots",
      "Dimensional Analytics Marts",
      "Apache Airflow"
    ],

    technologies: [
      "PostgreSQL",
      "Docker",
      "Python",
      "dlt",
      "PyArrow",
      "Snowflake",
      "dbt Core",
      "Apache Airflow"
    ],

    features: [
      "Use a local PostgreSQL retail database containing customers, products, orders, order items and payments as the source system.",
      "Simulate daily source-data changes.",
      "Use dlt incremental loading with updated_at watermark state and merge upserts.",
      "Load source datasets into Snowflake RAW.",
      "Build dbt staging models and transformation workflows.",
      "Track historical customer changes using SCD Type 2 snapshots.",
      "Design dim_customer, dim_product, dim_date and fact_orders models.",
      "Orchestrate ingestion, staging, snapshots, marts and tests using an Apache Airflow DAG with retries and task dependencies.",
      "Enforce data quality with automated dbt tests, including unique, not_null and relationships checks."
    ],

    outcomes: [
      "Retail analytics warehouse",
      "Historical customer tracking",
      "Dimensional data models",
      "Orchestrated ELT pipeline"
    ],

    github: "https://github.com/DineshKumarV-2001/retail-analytics-elt-pipeline",

    type: "Modern Data Stack"
  }
];
