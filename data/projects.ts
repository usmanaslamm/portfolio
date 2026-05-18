import type { Project } from "@/types";

export const projects: Project[] = [
  {
    title: "Telehealth Platform",
    domain: "Healthcare",
    domainColor: "teal",
    description:
      "A multi-stakeholder telehealth platform enabling seamless interaction between patients, providers, pharmacies, and labs at enterprise scale. Integrated DoseSpot for e-prescriptions, 1Merchant for payments, and TalkJS/Twilio for secure real-time communication and calling.",
    techStack: [
      "Java",
      "Python",
      "GCP",
      "REST APIs",
      "DoseSpot",
      "Twilio",
      "1Merchant",
    ],
    status: "Production",
  },
  {
    title: "AI Governance Platform",
    domain: "Generative AI",
    domainColor: "navy",
    description:
      "A Generative AI Governance Platform ensuring safe and compliant use of AI-generated content across regulated enterprise environments. Implemented policy control frameworks aligned with HIPAA, SOC 2, GDPR, and custom enterprise compliance rules.",
    techStack: ["Python", "GCP", "Generative AI", "HIPAA", "SOC 2", "GDPR"],
    status: "Production",
  },
  {
    title: "AI-Powered Supply Chain Intelligence",
    domain: "Supply Chain & AI",
    domainColor: "accent",
    description:
      "AI-powered data intelligence tools for a supply chain and telemarketing platform. Enables business teams to query structured and unstructured data sources — including PDFs and records — using natural language, turning raw documents into real-time operational decisions.",
    techStack: ["Python", "LLM Orchestration", "RAG", "GCP", "NLP", "ETL"],
    status: "Production",
  },
  {
    title: "Aviation Machine Design Agent",
    domain: "Aviation & Agentic AI",
    domainColor: "slate",
    description:
      "An agentic AI system for aviation machinery — a design agent generates optimised patterns for machine components, which are then fed directly into the manufacturing pipeline. Automates the design-to-production workflow, reducing manual engineering effort and improving precision in pattern generation.",
    techStack: ["Google ADK", "Multi-Agent Systems", "Python", "GCP", "Agentic AI"],
    status: "Production",
  },
  {
    title: "TripPak — Travel Booking System",
    domain: "Mobile App",
    domainColor: "purple",
    description:
      "A comprehensive mobile application streamlining communication between travelers and travel agents for local and international tourism. Features real-time bus tracking via interactive maps, trip planning, scheduling, and a full booking management system.",
    techStack: ["Mobile", "REST APIs", "Real-time Tracking", "Maps API"],
    status: "Final Year Project",
  },
];
