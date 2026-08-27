export type SkillGroup = {
  title: string;
  skills: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    title: "Backend Engineering",
    skills: [
      "Java",
      "Spring Boot",
      "Spring MVC",
      "Spring Data JPA",
      "REST APIs",
      "Microservices",
    ],
  },
  {
    title: "Python Engineering",
    skills: ["Python", "FastAPI", "Django", "Flask"],
  },
  {
    title: "Full-Stack Development",
    skills: ["React", "Angular", "TypeScript", "JavaScript", "HTML", "CSS"],
  },
  {
    title: "Applied AI",
    skills: [
      "LangGraph",
      "Agentic AI",
      "Multi-Agent Orchestration",
      "RAG Pipelines",
      "pgvector",
      "OpenAI API",
      "HuggingFace",
      "TensorFlow",
      "PyTorch",
    ],
  },
  {
    title: "Machine Learning",
    skills: [
      "Scikit-learn",
      "Pandas",
      "NumPy",
      "Exploratory Data Analysis",
      "Feature Engineering",
    ],
  },
  {
    title: "Data Engineering",
    skills: [
      "Databricks",
      "Delta Lake",
      "DBT",
      "Apache Spark",
      "ETL Pipelines",
      "PostgreSQL",
      "MySQL",
      "MongoDB",
    ],
  },
  {
    title: "Cloud & DevOps",
    skills: ["AWS", "Docker", "Kubernetes", "Jenkins", "Git", "GitHub"],
  },
];
