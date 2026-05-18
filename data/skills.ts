import type { SkillCategory } from "@/types";

export const skillCategories: SkillCategory[] = [
  {
    category: "Agentic AI",
    icon: "Bot",
    skills: [
      "Google ADK",
      "Model Context Protocol (MCP)",
      "Multi-Agent Systems",
      "Agent2Agent (A2A)",
      "LangGraph",
      "CrewAI",
      "ReAct Pattern",
    ],
  },
  {
    category: "Gen AI & LLMs",
    icon: "Brain",
    skills: [
      "LLM Orchestration",
      "Retrieval-Augmented Generation (RAG)",
      "Prompt Engineering",
      "Generative AI",
      "Vertex AI",
      "Tool Use",
    ],
  },
  {
    category: "Cloud",
    icon: "Cloud",
    skills: [
      "Google Cloud Platform (GCP)",
      "Cloud Run",
      "Cloud Functions",
      "Kubernetes",
      "Firebase",
      "Cloud-Native Development",
    ],
  },
  {
    category: "Languages",
    icon: "Code",
    skills: ["Python", "Java", "JavaScript", "Django"],
  },
  {
    category: "Backend",
    icon: "Server",
    skills: [
      "REST APIs",
      "Microservices",
      "SQL",
      "NoSQL",
      "ETL Pipelines",
      "System Design",
      "API Design & Development",
    ],
  },
  {
    category: "Governance",
    icon: "Shield",
    skills: [
      "AI Governance",
      "HIPAA",
      "SOC 2",
      "GDPR",
      "Responsible AI",
      "Policy Controls",
    ],
  },
  {
    category: "Tools & Practices",
    icon: "Wrench",
    skills: [
      "Git",
      "IntelliJ",
      "VS Code",
      "Jira",
      "Agile",
      "Code Review",
      "Technical Mentoring",
    ],
  },
];
