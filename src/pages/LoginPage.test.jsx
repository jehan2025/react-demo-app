import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { AuthProvider } from "../context/AuthContext";
import LoginPage from "./LoginPage";

function setup() {
  render(
    <AuthProvider>
      <MemoryRouter>
        <LoginPage />
      </MemoryRouter>
    </AuthProvider>
  );
}

describe("LoginPage", () => {
  it("shows an error for an empty phone", async () => {
    setup();
    await userEvent.click(screen.getByRole("button", { name: /login/i }));
    expect(screen.getByRole("alert")).toHaveTextContent(/required/i);
  });

  it("shows an error when the number lacks +254", async () => {
    setup();
    await userEvent.type(screen.getByLabelText(/phone number/i), "0712345678");
    await userEvent.click(screen.getByRole("button", { name: /login/i }));
    expect(screen.getByRole("alert")).toHaveTextContent(/\+254/);
  });
});
