import type { ProjectSlug } from "@/lib/portfolio-data";
import type {
  ResumeActivityEntry,
  ResumeEducationEntry,
  ResumeLabels,
  ResumeLanguage,
  ResumeSkillGroup,
  ResumeTimelineEntry,
} from "@/lib/resume/types";

type ResumeLanguageData = {
  filenameBase: string;
  name: string;
  role: string;
  labels: ResumeLabels;
  summary: readonly string[];
  skillGroups: readonly ResumeSkillGroup[];
  education: readonly ResumeEducationEntry[];
  activities: readonly ResumeActivityEntry[];
  timeline: readonly ResumeTimelineEntry[];
};

export const resumeLanguages = {
  ko: {
    filenameBase: "resume.ko",
    name: "김이안",
    role: "Backend Developer",
    labels: {
      role: "",
      summary: "간단 소개",
      contact: "연락처",
      skills: "기술",
      experience: "경력",
      projects: "주요 프로젝트",
      education: "학력",
      activities: "활동 · 교육",
      timeline: "타임라인",
    },
    summary: [
      "Kotlin/Spring 기반 백엔드 개발자로 MSA 설계부터 AWS·Oracle Cloud 인프라 구축, GitOps 배포 자동화, 운영 검증까지 직접 다룹니다.",
      "기존 앱 계약을 유지하는 레거시 마이그레이션과, 반복 가능한 테스트·배포 흐름을 단단하게 정리하는 데 강점이 있습니다.",
      "최근에는 AI 하네스 엔지니어링에 관심이 많아, Claude Code·Codex 같은 도구로 개발과 검증 흐름을 자동화하고 생산성을 끌어올리는 실험을 이어가고 있습니다.",
    ],
    skillGroups: [
      { title: "Backend", items: ["Kotlin", "Java", "Spring Boot", "Spring Security", "Spring Batch", "JPA", "QueryDSL"] },
      { title: "Data", items: ["PostgreSQL", "MySQL", "Redis", "RabbitMQ", "Flyway"] },
      { title: "Infra", items: ["Docker", "Kubernetes", "AWS", "Oracle Cloud", "Terraform", "ArgoCD", "GitHub Actions"] },
      { title: "Productivity", items: ["Codex", "Claude Code"] },
    ],
    education: [
      { school: "선문대학교", degree: "정보통신공학과", period: "2015.03 — 2022.02", note: "졸업" },
    ],
    activities: [
      {
        title: "AX 인재전쟁 2026 · 무신사 트랙 본선",
        detail: "전체 참가자 5,341명 중 최종 60인 선발 · 무신사 트랙 오프라인 본선에서 Icon Spread Radar 설계·구현",
        period: "2026.07",
        link: "https://hackathon.jocodingax.ai/",
      },
      {
        title: "2021 세계 AI 로봇 카레이스",
        detail: "카메라 영상처리부 담당 · 대회 참가 및 논문 작성",
        period: "2021",
        link: "https://doi.org/10.3745/PKIPS.y2021m11a.371",
      },
      {
        title: "제로베이스 부트캠프 수석 수료",
        detail: "주간 코딩테스트로 알고리즘·문제해결 역량 강화 · 팀 프로젝트 백엔드 개발",
        period: "2022.05 — 2022.11",
        link: "",
      },
    ],
    timeline: [
      { period: "2015.03", label: "선문대 입학" },
      { period: "2021", label: "AI 로봇 카레이스 · 논문" },
      { period: "2022.02", label: "선문대 졸업" },
      { period: "2022.05–11", label: "제로베이스 수석 수료" },
      { period: "2023.04–24.08", label: "Arffy · 팀" },
      { period: "2024.08–25.02", label: "Mining5000 · 주임" },
      { period: "2025.02–12", label: "NailTocToc · 대리" },
      { period: "2026.03–현재", label: "NooooK · 팀" },
      { period: "2026.07", label: "AX 인재전쟁 · 무신사 트랙 본선" },
    ],
  },
  en: {
    filenameBase: "resume.en",
    name: "Ian Kim",
    role: "Backend Developer",
    labels: {
      role: "",
      summary: "Introduction",
      contact: "Contact",
      skills: "Skills",
      experience: "Experience",
      projects: "Selected Projects",
      education: "Education",
      activities: "Activities & Training",
      timeline: "Timeline",
    },
    summary: [
      "Kotlin/Spring backend developer working end to end — from MSA design to AWS/Oracle Cloud infrastructure, GitOps deployment automation, and production verification.",
      "Strong at legacy-compatible migrations that preserve existing app contracts, and at building repeatable test and deployment workflows.",
      "Lately deeply interested in AI harness engineering — using tools like Claude Code and Codex to automate development and verification workflows and push productivity further.",
    ],
    skillGroups: [
      { title: "Backend", items: ["Kotlin", "Java", "Spring Boot", "Spring Security", "Spring Batch", "JPA", "QueryDSL"] },
      { title: "Data", items: ["PostgreSQL", "MySQL", "Redis", "RabbitMQ", "Flyway"] },
      { title: "Infra", items: ["Docker", "Kubernetes", "AWS", "Oracle Cloud", "Terraform", "ArgoCD", "GitHub Actions"] },
      { title: "Productivity", items: ["Codex", "Claude Code"] },
    ],
    education: [
      { school: "Sun Moon University", degree: "Information and Communication Engineering", period: "2015.03 — 2022.02", note: "Graduated" },
    ],
    activities: [
      {
        title: "AX Talent War 2026 · MUSINSA Track Final",
        detail: "Selected as one of 60 finalists from 5,341 participants · designed and built Icon Spread Radar at the offline final",
        period: "2026.07",
        link: "https://hackathon.jocodingax.ai/",
      },
      {
        title: "2021 World AI Robot Car Race",
        detail: "Camera image-processing module · competed and co-authored a paper",
        period: "2021",
        link: "https://doi.org/10.3745/PKIPS.y2021m11a.371",
      },
      {
        title: "ZeroBase Bootcamp — graduated top of cohort",
        detail: "Weekly coding tests for algorithms and problem-solving · team-project backend development",
        period: "2022.05 — 2022.11",
        link: "",
      },
    ],
    timeline: [
      { period: "2015.03", label: "Entered Sun Moon Univ." },
      { period: "2021", label: "AI Robot Car Race · paper" },
      { period: "2022.02", label: "Graduated (B.Eng.)" },
      { period: "2022.05–11", label: "ZeroBase · top of cohort" },
      { period: "2023.04–24.08", label: "Arffy · team" },
      { period: "2024.08–25.02", label: "Mining5000 · Associate" },
      { period: "2025.02–12", label: "NailTocToc · Asst. Mgr" },
      { period: "2026.03–now", label: "NooooK · team" },
      { period: "2026.07", label: "AX Talent War · MUSINSA final" },
    ],
  },
} as const satisfies Record<ResumeLanguage, ResumeLanguageData>;

export const resumeProjectSlugs = [
  "ax-talent-war-musinsa",
  "readinggarden-kotlin-backend",
  "nailtoctoc-backend",
  "nailtoctoc-kiosk",
  "amp-recommendation",
  "accounting-commission",
  "arffy",
] as const satisfies readonly ProjectSlug[];
