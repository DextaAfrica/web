import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { HomeProperties } from "./home-properties";

describe("HomeProperties", () => {
  it("cycles visible properties when clicking Next and Previous", () => {
    render(<HomeProperties />);

    expect(screen.getByText("D’Lennox Residential")).toBeInTheDocument();
    expect(screen.getByText("D’Lodge Apartment")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Next properties" }));
    expect(screen.getByText("Dexta Court")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Previous properties" }));
    expect(screen.getByText("D’Lennox Residential")).toBeInTheDocument();
  });
});
