import type { Experience } from "./types";

export const experiences: Experience[] = [
  {
    period: "2026.03 — Present",
    location: "Korea",
    title: "Backend Developer",
    company: "NooooK Studio",
    status: "Team",
    translationKey: "nooook-studio",
    summary:
      "Migrated the ReadingGarden app backend from Python/Django to Kotlin/Spring Boot and moved the entire infrastructure from AWS EC2 to Oracle Cloud A1. Joined the dog and cat care management app from the planning stage and own its backend (currently in planning).",
    stack: ["Kotlin", "Spring Boot", "PostgreSQL", "Docker", "GitHub Actions", "Oracle Cloud A1"],
  },
  {
    period: "2025.02 — 2025.12",
    location: "Korea",
    title: "Backend Developer / 대리",
    company: "NailTocToc",
    status: "Company",
    translationKey: "nailtoctoc",
    summary:
      "Designed the initial backend and infrastructure architecture and built the entire AWS EKS Kubernetes infrastructure single-handedly (ArgoCD GitOps Blue-Green, Terraform IaC). Contributed broadly across all seven microservices, supporting stable operations and quality across the platform.",
    stack: ["Kotlin", "Spring Boot 3", "PostgreSQL", "Redis", "RabbitMQ", "AWS EKS", "Terraform", "ArgoCD"],
  },
  {
    period: "2024.08 — 2025.02",
    location: "Korea",
    title: "Backend Developer / 주임",
    company: "Mining5000",
    status: "Company",
    translationKey: "mining5000",
    summary:
      "Single-handedly drove three client projects end to end — from on-site sales meetings and initial PoC to requirement design and development. Delivered Clova OCR/OpenAI data processing, Pinecone-based collaboration recommendations, and RPA automation.",
    stack: ["Kotlin", "Spring Boot 3", "MySQL", "OpenAI API", "Pinecone", "Clova OCR", "Brity RPA"],
  },
  {
    period: "2023.04 — 2024.08",
    location: "Korea",
    title: "Backend Developer",
    company: "Arffy",
    status: "Team",
    translationKey: "arffy",
    summary:
      "On the Arffy team project, built the backend for a vintage lighting store. As one of two backend developers, I owned all user-facing APIs — order concurrency control with pessimistic locking, personal-data encryption via JPA Converter, JWT/Kakao OAuth, and PortOne payments — and operated the live service for nine months.",
    stack: ["Kotlin", "Spring Boot 2", "MySQL", "AWS EC2", "AWS S3", "Docker", "PortOne"],
  },
];
