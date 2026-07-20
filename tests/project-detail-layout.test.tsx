import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ProjectDetail } from "@/components/projects/ProjectDetail";
import { LanguageProvider } from "@/contexts/LanguageContext";
import { getAdjacentProjects, getProjectBySlug, getProjectDescription } from "@/lib/projects";

describe("ProjectDetail layout", () => {
  it("uses a compressed mobile hero instead of a full-screen mobile layout", () => {
    const project = getProjectBySlug("readinggarden-kotlin-backend");

    if (!project) {
      throw new Error("Expected ReadingGarden project fixture");
    }

    const { container } = render(
      <LanguageProvider>
        <ProjectDetail project={project} adjacent={getAdjacentProjects(project.slug)} />
      </LanguageProvider>,
    );

    const hero = container.querySelector("#project-hero");
    const heroTitle = hero?.querySelector("h1");
    const heroClasses = hero?.className.split(/\s+/) ?? [];
    const summary = getProjectDescription(project);
    const summaryOccurrences = (hero?.textContent?.match(new RegExp(summary, "g")) ?? []).length;

    expect(hero?.className).toContain("min-h-[auto]");
    expect(hero?.className).toContain("md:min-h-[100dvh]");
    expect(heroClasses).not.toContain("min-h-screen");
    expect(heroTitle?.className).toContain("text-[clamp(1.95rem,8vw,2.8rem)]");
    expect(summaryOccurrences).toBe(1);
  });

  it("renders app screenshots with explicit intrinsic dimensions", () => {
    const project = getProjectBySlug("readinggarden-kotlin-backend");

    if (!project) {
      throw new Error("Expected ReadingGarden project fixture");
    }

    const { getAllByAltText } = render(
      <LanguageProvider>
        <ProjectDetail project={project} adjacent={getAdjacentProjects(project.slug)} />
      </LanguageProvider>,
    );

    expect(getAllByAltText("ReadingGarden App Store screenshot 1").every((image) => image.getAttribute("width") === "600")).toBe(true);
    expect(getAllByAltText("ReadingGarden App Store screenshot 1").every((image) => image.getAttribute("height") === "1299")).toBe(true);
  });

  it("renders the AX Talent War final photo once as a landscape hero", () => {
    const project = getProjectBySlug("ax-talent-war-musinsa");

    if (!project) {
      throw new Error("Expected AX Talent War project fixture");
    }

    const { getAllByAltText, getAllByText } = render(
      <LanguageProvider>
        <ProjectDetail project={project} adjacent={getAdjacentProjects(project.slug)} />
      </LanguageProvider>,
    );

    const images = getAllByAltText("Ian Kim's desk at the AX Talent War 2026 MUSINSA track offline final");

    expect(images).toHaveLength(1);
    expect(images.every((image) => image.getAttribute("width") === "1280")).toBe(true);
    expect(images.every((image) => image.getAttribute("height") === "960")).toBe(true);
    expect(getAllByText("AX Talent War 2026 Offline Final")).toHaveLength(1);
  });
});
