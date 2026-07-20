import { act, render } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { SmoothScroll } from "@/components/layout/SmoothScroll";

const lenis = vi.hoisted(() => ({
  construct: vi.fn(),
  destroy: vi.fn(),
  raf: vi.fn(),
}));

vi.mock("lenis", () => ({
  default: class MockLenis {
    constructor() {
      lenis.construct();
    }

    destroy = lenis.destroy;
    raf = lenis.raf;
  },
}));

describe("SmoothScroll", () => {
  afterEach(() => {
    vi.clearAllMocks();
    vi.unstubAllGlobals();
  });

  it("stops and restarts Lenis when reduced-motion changes", () => {
    let matches = false;
    let changeListener: (() => void) | undefined;
    const mediaQuery = {
      get matches() {
        return matches;
      },
      addEventListener: vi.fn((_type: string, listener: () => void) => {
        changeListener = listener;
      }),
      removeEventListener: vi.fn(),
    } as unknown as MediaQueryList;

    vi.stubGlobal("matchMedia", vi.fn(() => mediaQuery));
    vi.stubGlobal("requestAnimationFrame", vi.fn(() => 7));
    vi.stubGlobal("cancelAnimationFrame", vi.fn());

    const { unmount } = render(<SmoothScroll />);

    expect(lenis.construct).toHaveBeenCalledTimes(1);

    matches = true;
    act(() => changeListener?.());

    expect(lenis.destroy).toHaveBeenCalledTimes(1);

    matches = false;
    act(() => changeListener?.());

    expect(lenis.construct).toHaveBeenCalledTimes(2);

    unmount();

    expect(lenis.destroy).toHaveBeenCalledTimes(2);
  });
});
