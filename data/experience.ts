import type { Experience } from "@/types";

export const experiences: Experience[] = [
  {
    title: "Lead Software Engineer",
    subtitle: "Agentic AI Engineer",
    company: "Z-Axiss (SMC Pvt. Ltd.)",
    period: "May 2024 – Present",
    type: "Full-time",
    tag: "Current Role",
    tagColor: "green",
    summary:
      "Leading engineering teams and driving the design and delivery of intelligent, enterprise-grade AI systems on Google Cloud Platform.",
    bullets: [
      "Architecting and delivering multi-agent AI systems using Google ADK, Model Context Protocol (MCP), and Agent2Agent (A2A) protocol — enabling autonomous, tool-using AI agents that integrate securely with live enterprise infrastructure.",
      "Spearheading enterprise AI governance: designing and implementing HIPAA, SOC 2, and GDPR-aligned policy control frameworks that allow regulated organisations to adopt generative AI responsibly and at scale.",
      "Directing end-to-end system design across backend services, LLM orchestration layers, and RAG pipelines on Vertex AI — ensuring scalability, reliability, and production readiness from architecture to deployment.",
      "Developed AI-powered natural language querying tools for a supply chain platform, enabling non-technical business teams to extract real-time insights from structured and unstructured data sources including PDFs.",
      "Leading the engineering team through code reviews, architecture discussions, and cross-functional collaboration — fostering a culture of technical excellence, continuous learning, and accountable delivery.",
    ],
    techStack: [
      "Google ADK",
      "MCP",
      "Vertex AI",
      "GCP",
      "Python",
      "LangGraph",
      "RAG",
    ],
  },
  {
    title: "Software Engineer",
    company: "Z-Axiss (SMC Pvt. Ltd.)",
    period: "May 2022 – May 2024",
    type: "Full-time",
    tag: "Promoted to Lead",
    tagColor: "blue",
    summary:
      "Contributed to the full-cycle design, development, and delivery of complex backend systems and APIs across multiple enterprise product domains.",
    bullets: [
      "Designed and built a multi-stakeholder telehealth platform serving patients, providers, pharmacies, and labs at enterprise scale — integrating DoseSpot (e-prescriptions), 1Merchant (payments), and TalkJS/Twilio for real-time secure communication.",
      "Developed and delivered multiple enterprise-grade applications using Trillo Workbench, enforcing modular, clean architecture and creating secure, scalable APIs tailored to complex business workflows.",
      "Built and maintained ETL pipelines integrating BlueEHR, Healthie, and Rippling into analytics and compliance reporting systems — supporting data-driven decision-making across business units.",
      "Designed RESTful APIs and scalable backend services across SQL and NoSQL databases, supporting multi-tenant architectures with a consistent focus on performance, security, and clean code standards.",
      "Actively participated in sprint planning, system design reviews, and DevOps workflows on GCP — collaborating across cross-functional teams to deliver reliable, well-tested software on schedule.",
    ],
    techStack: [
      "Java",
      "Python",
      "GCP",
      "REST APIs",
      "SQL",
      "NoSQL",
      "Trillo Workbench",
    ],
  },
];
