import { act, render } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { Hero } from "@/components/sections/Hero";
import { LanguageProvider } from "@/contexts/LanguageContext";

describe("Hero motion", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("finishes the active reveal and removes its listener when reduced motion is enabled", () => {
    let matches = false;
    let changeListener: (() => void) | undefined;
    const addEventListener = vi.fn((_type: string, listener: () => void) => {
      changeListener = listener;
    });
    const removeEventListener = vi.fn();
    const mediaQuery = {
      get matches() {
        return matches;
      },
      addEventListener,
      removeEventListener,
    } as unknown as MediaQueryList;

    vi.stubGlobal("matchMedia", vi.fn(() => mediaQuery));

    const { unmount } = render(
      <LanguageProvider>
        <Hero />
      </LanguageProvider>,
    );

    expect(addEventListener).toHaveBeenCalledWith("change", expect.any(Function));

    matches = true;
    act(() => changeListener?.());

    expect((document.querySelector(".hero-word") as HTMLElement).style.opacity).toBe("");

    unmount();

    expect(removeEventListener).toHaveBeenCalledWith("change", changeListener);
  });
});
