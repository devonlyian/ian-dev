import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Projects } from "@/components/sections/Projects";
import { LanguageProvider } from "@/contexts/LanguageContext";
import { projects } from "@/lib/portfolio-data";

describe("Projects section", () => {
  it("expands project rows without navigating from the title row", () => {
    render(
      <LanguageProvider>
        <Projects />
      </LanguageProvider>,
    );

    const hackathonButton = screen.getByRole("button", {
      name: /AX 인재전쟁 2026 — MUSINSA/i,
    });
    const readingGardenButton = screen.getByRole("button", {
      name: /ReadingGarden Kotlin Migration Backend/i,
    });

    expect(hackathonButton.getAttribute("aria-expanded")).toBe("true");
    expect(readingGardenButton.getAttribute("aria-expanded")).toBe("false");

    fireEvent.mouseEnter(readingGardenButton);

    expect(readingGardenButton.getAttribute("aria-expanded")).toBe("false");

    fireEvent.click(readingGardenButton);

    expect(hackathonButton.getAttribute("aria-expanded")).toBe("false");
    expect(readingGardenButton.getAttribute("aria-expanded")).toBe("true");
    const closedPanel = document.getElementById(hackathonButton.getAttribute("aria-controls") ?? "");
    const openPanel = document.getElementById(readingGardenButton.getAttribute("aria-controls") ?? "");

    expect(
      closedPanel?.getAttribute("aria-hidden"),
    ).toBe("true");
    expect(closedPanel?.hasAttribute("inert")).toBe(true);
    expect(within(closedPanel as HTMLElement).queryByRole("link", { name: "Case Study" })).toBeNull();
    expect(within(openPanel as HTMLElement).getByRole("link", { name: "Case Study" })).toBeTruthy();
  });

  it("keeps case study links as the explicit route to project details", () => {
    render(
      <LanguageProvider>
        <Projects />
      </LanguageProvider>,
    );

    expect(screen.getAllByRole("link", { name: /Case Study/i })[0]?.getAttribute("href")).toBe(
      "/projects/ax-talent-war-musinsa",
    );
  });

  it("keeps project summary copy canonical instead of duplicating tagline and description", () => {
    expect(projects.every((project) => !("description" in project))).toBe(true);
  });
});
