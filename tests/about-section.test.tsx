import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { About } from "@/components/sections/About";
import { LanguageProvider, languageText } from "@/contexts/LanguageContext";

describe("About section", () => {
  it("renders Korean copy from locale data instead of component literals", () => {
    localStorage.setItem("language", "ko");

    render(
      <LanguageProvider>
        <About />
      </LanguageProvider>,
    );

    expect(screen.getByText(languageText.ko.about.paragraphs[0].emphasis)).toBeTruthy();
    expect(screen.queryByText("운영에서 안정성이 드러나는 지점")).toBeNull();
  });

  it("lets visitors pause the technology marquee", () => {
    render(
      <LanguageProvider>
        <About />
      </LanguageProvider>,
    );

    const pauseButton = screen.getByRole("button", { name: "Pause" });
    const marquee = document.querySelector(".animate-tech-marquee");

    expect(pauseButton.getAttribute("aria-pressed")).toBe("false");

    fireEvent.click(pauseButton);

    expect(screen.getByRole("button", { name: "Play" }).getAttribute("aria-pressed")).toBe("true");
    expect((marquee as HTMLElement | null)?.style.animationPlayState).toBe("paused");
  });
});
