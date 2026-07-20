import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { useRef, useState } from "react";
import { describe, expect, it } from "vitest";
import { MenuOverlay } from "@/components/layout/MenuOverlay";

function MenuHarness() {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);

  return (
    <>
      <button ref={triggerRef} type="button" aria-expanded={open} onClick={() => setOpen(true)}>
        Open menu
      </button>
      <MenuOverlay open={open} onClose={() => setOpen(false)} returnFocusRef={triggerRef} />
      <section id="about">
        <h2>About target</h2>
      </section>
    </>
  );
}

describe("MenuOverlay", () => {
  it("moves focus into the menu, traps Tab, and restores focus after Escape", async () => {
    render(<MenuHarness />);

    const trigger = screen.getByRole("button", { name: "Open menu" });
    fireEvent.click(trigger);

    const closeButton = screen.getByRole("button", { name: "Close menu" });
    const lastLink = screen.getByRole("link", { name: "GitHub" });

    await waitFor(() => expect(document.activeElement).toBe(closeButton));

    lastLink.focus();
    fireEvent.keyDown(document, { key: "Tab" });
    expect(document.activeElement).toBe(closeButton);

    fireEvent.keyDown(document, { key: "Tab", shiftKey: true });
    expect(document.activeElement).toBe(lastLink);

    fireEvent.keyDown(document, { key: "Escape" });
    expect(trigger.getAttribute("aria-expanded")).toBe("false");
    await waitFor(() => expect(document.activeElement).toBe(trigger));
  });

  it("moves focus to the selected section instead of restoring the menu trigger", async () => {
    render(<MenuHarness />);

    const trigger = screen.getByRole("button", { name: "Open menu" });
    fireEvent.click(trigger);

    await waitFor(() => expect(document.activeElement).toBe(screen.getByRole("button", { name: "Close menu" })));

    fireEvent.click(screen.getByRole("link", { name: /^About\b/ }));

    await waitFor(() =>
      expect(document.activeElement).toBe(screen.getByRole("heading", { name: "About target" })),
    );
    expect(trigger.getAttribute("aria-expanded")).toBe("false");
  });
});
