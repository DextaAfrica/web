import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { HomeFaq } from "./home-faq";

describe("HomeFaq", () => {
  it("expands the first FAQ by default and toggles items on click", () => {
    render(<HomeFaq />);

    const firstButton = screen.getByRole("button", { name: /What does Dexta Africa do/i });
    const secondButton = screen.getByRole("button", {
      name: /What types of development does Dexta work on/i,
    });

    expect(firstButton).toHaveAttribute("aria-expanded", "true");
    expect(secondButton).toHaveAttribute("aria-expanded", "false");

    fireEvent.click(secondButton);
    expect(firstButton).toHaveAttribute("aria-expanded", "false");
    expect(secondButton).toHaveAttribute("aria-expanded", "true");
  });
});
