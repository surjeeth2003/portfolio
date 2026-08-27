export type ProjectSection = {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
};

export type Project = {
  slug: string;
  name: string;
  flagship?: boolean;
  /** Short blurb for compact previews (homepage, index cards). */
  summary: string;
  /** Curated subset shown on compact previews. */
  highlightTech: string[];
  /** Full verified technology list, shown on the case-study page. */
  tech: string[];
  overview: string;
  problem: string;
  /** Case-study body, in the order defined by context/project-details.md. */
  sections: ProjectSection[];
  /** Verified conceptual pipeline steps, only where explicitly documented. */
  workflow?: string[];
  /** Verified outcome metric, stated exactly as documented — nothing added. */
  result?: string;
  /** Honest note on what's still missing (screenshots, repo/demo links). */
  assetsNote?: string;
};

// Only independent personal projects belong here. HashedIn internship work
// lives in content/experience.ts and must not be duplicated into this list.
export const projects: Project[] = [
  {
    slug: "dynamic-price-prediction",
    name: "Dynamic Price Prediction in E-commerce",
    flagship: true,
    summary:
      "An end-to-end machine learning workflow for e-commerce price prediction, taken beyond a notebook: exploratory analysis and feature engineering through to a Flask application with MySQL and an automated Jenkins CI/CD pipeline. Reported prediction accuracy: 96%.",
    highlightTech: ["Python", "Flask", "Scikit-learn", "MySQL", "Jenkins"],
    tech: [
      "Python",
      "Flask",
      "Scikit-learn",
      "Pandas",
      "NumPy",
      "MySQL",
      "Jenkins",
      "JIRA",
    ],
    overview:
      "An independent project applying machine learning to e-commerce pricing, taken from raw data through to a deployed Flask application with an automated CI/CD pipeline — not left as a notebook exercise.",
    problem:
      "E-commerce prices need to respond to shifting demand and market conditions. The goal was to predict prices from historical and product data and serve those predictions through a working application, rather than stopping at a model demonstration.",
    sections: [
      {
        heading: "Technical Approach",
        paragraphs: [
          "The project followed a standard applied machine learning workflow: exploratory data analysis to understand the dataset, feature engineering to prepare it for modeling, iterative model development with Scikit-learn, and evaluation before the model was wired into a Flask application.",
        ],
      },
      {
        heading: "Data Analysis & Feature Engineering",
        bullets: [
          "Exploratory data analysis to understand the dataset's distributions and relationships",
          "Feature engineering to prepare the data for modeling",
          "Pandas and NumPy used throughout for data manipulation",
        ],
      },
      {
        heading: "Model Development & Evaluation",
        bullets: [
          "Iterative model development using Scikit-learn",
          "Model evaluation prior to integration into the application",
        ],
      },
      {
        heading: "Application Architecture",
        bullets: [
          "A Flask application to serve predictions",
          "MySQL for data storage",
          "Built with a scalable software architecture in mind",
        ],
      },
      {
        heading: "CI/CD & Engineering Workflow",
        bullets: [
          "An automated Jenkins CI/CD pipeline covering build, test, and deploy",
          "Work tracked and organized using JIRA within an Agile workflow",
        ],
      },
    ],
    workflow: [
      "Data",
      "Exploratory Analysis",
      "Feature Engineering",
      "Model Development",
      "Evaluation",
      "Flask Application",
      "MySQL",
      "Jenkins CI/CD",
    ],
    result: "Reported prediction accuracy: 96%.",
    assetsNote:
      "Screenshots, repository link, and live deployment link to be added once available.",
  },
  {
    slug: "developer-observability-assistant",
    name: "AI-Powered Developer Observability & Incident Assistant",
    summary:
      "A production-style observability platform that monitors logs and metrics, correlates incidents across services, and uses Retrieval-Augmented Generation over historical incident data to ground root-cause explanations and remediation suggestions.",
    highlightTech: ["Java", "Spring Boot", "Apache Kafka", "pgvector", "Docker"],
    tech: [
      "Java",
      "Spring Boot",
      "Python",
      "FastAPI",
      "React",
      "TypeScript",
      "PostgreSQL",
      "Redis",
      "Apache Kafka",
      "OpenAI API",
      "pgvector",
      "OpenTelemetry",
      "Docker",
      "AWS",
    ],
    overview:
      "An independent, production-style engineering project for monitoring distributed applications, correlating incidents across services, and using AI to explain probable root causes and suggest remediation.",
    problem:
      "Modern distributed applications generate logs, metrics, and incidents across many services, which makes it difficult to understand what actually went wrong and why. The goal was to monitor those signals, detect anomalies, correlate incidents across services, and provide context-aware explanations of probable root causes and remediation steps.",
    sections: [
      {
        heading: "System Architecture",
        paragraphs: [
          "The platform uses Apache Kafka as an event backbone for processing application events and incident-related information, with a Java/Spring Boot and Python/FastAPI backend and a React/TypeScript frontend.",
        ],
        bullets: [
          "Java and Spring Boot backend services",
          "Python and FastAPI services",
          "Apache Kafka as the event backbone",
          "OpenTelemetry instrumentation across services",
          "PostgreSQL and Redis for storage and caching",
          "React and TypeScript frontend",
        ],
      },
      {
        heading: "Event & Incident Processing",
        bullets: [
          "Monitoring of logs and metrics",
          "Cross-service incident correlation",
          "Events and incident-related information processed through Kafka",
        ],
      },
      {
        heading: "Detection & Correlation",
        bullets: [
          "Anomaly detection across monitored signals",
          "Correlating related incidents across services rather than treating them in isolation",
        ],
      },
      {
        heading: "RAG Workflow",
        paragraphs: [
          "pgvector is used as the vector database for semantic search over historical incident data. The OpenAI API provides embeddings and LLM-based explanations, grounding responses in historical incident information rather than producing generic answers.",
        ],
      },
      {
        heading: "Root-Cause Explanation",
        bullets: [
          "LLM-generated root-cause explanations grounded in semantically similar historical incidents",
          "Suggested remediation steps surfaced alongside each explanation",
          "Surfaced in a React and TypeScript frontend alongside alerts and incident information",
        ],
      },
      {
        heading: "Deployment",
        paragraphs: [
          "The system is containerized with Docker and deployed on AWS.",
        ],
      },
    ],
    assetsNote:
      "Architecture diagrams, screenshots, repository link, and live demo link to be added once available.",
  },
];
