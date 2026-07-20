import { describe, expect, it } from "vitest";
import { resumeProjectSlugs } from "@/lib/data/resume";
import { projects } from "@/lib/portfolio-data";
import { isResumeEnabled } from "@/lib/resume/access";
import { buildResumeDocument } from "@/lib/resume/model";

describe("resume model", () => {
  it("builds Korean and English resume documents with required sections", () => {
    const ko = buildResumeDocument("ko");
    const en = buildResumeDocument("en");

    expect(ko).toMatchObject({
      language: "ko",
      filenameBase: "resume.ko",
      name: "김이안",
      role: "Backend Developer",
      labels: {
        role: "",
      },
    });
    expect(en).toMatchObject({
      language: "en",
      filenameBase: "resume.en",
      name: "Ian Kim",
      role: "Backend Developer",
      labels: {
        role: "",
      },
    });

    expect(ko.summary.length).toBeGreaterThan(0);
    expect(en.summary.length).toBeGreaterThan(0);
    expect(ko.contact.map((item) => item.label)).toEqual(["Email", "GitHub", "Website"]);
    expect(en.contact.map((item) => item.label)).toEqual(["Email", "GitHub", "Website"]);
    expect(ko.skills.length).toBeGreaterThan(2);
    expect(en.skills.length).toBeGreaterThan(2);
    expect(ko.experiences.length).toBeGreaterThan(0);
    expect(en.experiences.length).toBeGreaterThan(0);
    expect(ko.projects.map((project) => project.title)).toContain("ReadingGarden Kotlin Migration Backend");
    expect(en.projects.map((project) => project.title)).toContain("ReadingGarden Kotlin Migration Backend");
    expect(ko.projects.map((project) => project.title)).toEqual([
      "AX 인재전쟁 2026 — MUSINSA",
      "ReadingGarden Kotlin Migration Backend",
      "NailTocToc MSA Backend",
      "NailTocToc Kiosk",
      "AMP Collaboration Recommendation System",
      "Accounting Commission System",
      "Arffy",
    ]);
    expect(ko.activities[0]).toMatchObject({
      title: "AX 인재전쟁 2026 · 무신사 트랙 본선",
      period: "2026.07",
    });
    expect(ko.activities[0]?.detail).toContain("5,341명 중 최종 60인");
    expect(ko.skills.find((group) => group.title === "Infra")?.items).toContain("AWS");
    expect(ko.skills.find((group) => group.title === "Infra")?.items).toContain("Oracle Cloud");
    expect(ko.skills.find((group) => group.title === "Infra")?.items).not.toContain("AWS EKS");
    expect(ko.skills.find((group) => group.title === "Productivity")?.items).toEqual(["Codex", "Claude Code"]);
    expect(ko.skills.find((group) => group.title === "AI")).toBeUndefined();
    expect(ko.experiences.find((experience) => experience.company === "Arffy")?.summary).toContain("팀 프로젝트");
    expect(en.experiences.find((experience) => experience.company === "Arffy")?.summary).toContain("team project");
    expect(ko.projects.find((project) => project.title === "Arffy")?.description).toContain("팀 프로젝트");
    expect(en.projects.find((project) => project.title === "Arffy")?.description).toContain("Team project");
    expect(ko.experiences.find((experience) => experience.company === "NailTocToc")?.employmentType).toBe("정규직");
    expect(ko.experiences.find((experience) => experience.company === "Arffy")?.employmentType).toBe("팀 프로젝트");
    expect(en.experiences.find((experience) => experience.company === "NailTocToc")?.employmentType).toBe("Full-time");
    expect(en.experiences.find((experience) => experience.company === "Arffy")?.employmentType).toBe("Team Project");
  });

  it("keeps selected resume projects backed by portfolio projects", () => {
    const knownSlugs = new Set(projects.map((project) => project.slug));

    expect(resumeProjectSlugs.every((slug) => knownSlugs.has(slug))).toBe(true);
  });

  it("local resume access is closed by default and opens only with RESUME_ENABLED=1", () => {
    expect(isResumeEnabled({})).toBe(false);
    expect(isResumeEnabled({ RESUME_ENABLED: "0" })).toBe(false);
    expect(isResumeEnabled({ RESUME_ENABLED: "true" })).toBe(false);
    expect(isResumeEnabled({ RESUME_ENABLED: "1" })).toBe(true);
  });
});
