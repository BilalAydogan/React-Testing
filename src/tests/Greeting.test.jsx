import React from "react";
import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import "@testing-library/jest-dom/vitest";
import Greeting from "../components/Greeting";

describe("Greeting", () => {
  it("render a default greeting", () => {
    render(<Greeting />);
    expect(screen.getByText("Merhaba, Dünya")).toBeInTheDocument();
  });

  it("render greeting with a name", () => {
    render(<Greeting name="Bilal" />);
    expect(screen.getByText("Merhaba, Bilal")).toBeInTheDocument();
  });
});
