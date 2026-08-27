export type Workstream = {
  index: string;
  area: string;
  title: string;
  summary: string;
  tech: string[];
  /** Verified, documented outcome — omitted where none is documented. */
  outcome?: string;
};

// All HashedIn by Deloitte internship work lives here exclusively and must
// never be presented as independent projects (see content/projects.ts).
export const experience = {
  company: "HashedIn by Deloitte",
  role: "Software Engineering Intern",
  location: "Bengaluru, India",
  duration: "Apr 2026 – Aug 2026",
  overview:
    "Worked across backend engineering, applied AI, agentic automation, frontend development, and data engineering across four workstreams.",
  workstreams: [
    {
      index: "01",
      area: "Applied AI",
      title: "AI-Driven Clinical Trial Protocol Drafting Platform",
      summary:
        "Worked on a platform that pulled live data from the ClinicalTrials.gov public API and used AI to help draft protocol sections, with review, editing, and human involvement before finalization.",
      tech: ["HuggingFace", "TensorFlow", "PyTorch", "Docker"],
      outcome:
        "Ranked in the Top 5 at HashedIn's internal product expo and received positive client feedback.",
    },
    {
      index: "02",
      area: "Agentic AI",
      title: "AgentFactory",
      summary:
        "A multi-agent automation pipeline that turns a plain-language project requirement into a complete downloadable project through structured agent processing, human-in-the-loop review, self-critique, and iterative improvement rather than one-shot generation.",
      tech: ["Python", "LangGraph"],
    },
    {
      index: "03",
      area: "Backend & Full-Stack",
      title: "SmartWatch Community Platform",
      summary:
        "A backend-heavy, microservices-style fitness community platform with 20+ REST APIs covering local and admin-created challenges, feature- and level-gated participation, and a rewards/leveling system. Later took ownership of re-implementing the client-facing application in Angular within an unfamiliar frontend codebase.",
      tech: ["Java", "Spring Boot", "Angular"],
    },
    {
      index: "04",
      area: "Data Engineering",
      title: "Medallion Architecture ETL Pipelines",
      summary:
        "Designed and automated medallion-architecture pipelines processing 4+ data sources, including CSV and spreadsheet inputs, across 200,000+ records — with DAG-oriented orchestration, automated validation, and stakeholder dashboards. Traced data quality issues to their root causes rather than only patching symptoms.",
      tech: ["Databricks", "Delta Lake", "DBT"],
    },
  ] as Workstream[],
};
