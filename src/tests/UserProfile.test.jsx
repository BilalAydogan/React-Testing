import React from "react";
import "@testing-library/jest-dom/vitest";
import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import UserProfile from "../components/UserProfile";

describe("UserProfile – success", () => {
  it("shows loading then user data", async () => {
    render(<UserProfile userId={1} />);

    expect(screen.getByText(/loading/i)).toBeInTheDocument();

    expect(
      await screen.findByRole("heading", { name: /leanne graham/i })
    ).toBeInTheDocument();

    expect(screen.getByText(/sincere@april.biz/i)).toBeInTheDocument();
  });
});
describe("UserProfile – error", () => {
  it("shows error message on server error", async () => {
    render(<UserProfile userId={500} />);

    expect(await screen.findByRole("alert")).toHaveTextContent(
      /kullanıcı yüklenemedi/i
    );
  });
});
