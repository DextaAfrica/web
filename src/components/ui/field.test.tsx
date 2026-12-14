import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Field, Input } from "./field";

describe("Field", () => {
  it("wires label, aria-invalid, and error message via aria-describedby", () => {
    render(
      <Field label="Email Address" required error="Invalid email">
        {(a11y) => <Input {...a11y} type="email" />}
      </Field>,
    );

    const input = screen.getByLabelText(/Email Address/i);
    expect(input).toHaveAttribute("aria-invalid", "true");
    const alert = screen.getByRole("alert");
    expect(alert).toHaveTextContent("Invalid email");
    expect(input.getAttribute("aria-describedby")).toContain(alert.id);
  });
});
