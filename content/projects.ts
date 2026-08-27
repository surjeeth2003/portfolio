export type Project = {
  slug: string;
  name: string;
  flagship?: boolean;
  summary: string;
  /** Curated subset shown on compact previews (homepage, index cards). */
  highlightTech: string[];
  /** Full verified technology list, used on the case-study page. */
  tech: string[];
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
  },
];
