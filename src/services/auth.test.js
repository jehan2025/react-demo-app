import { describe, it, expect } from "vitest";
import { validatePhone, mockLogin } from "./auth";

describe("validatePhone", () => {
  it("requires a value", () => {
    expect(validatePhone("")).toMatch(/required/);
  });

  it("requires the +254 prefix", () => {
    expect(validatePhone("0712345678")).toMatch(/\+254/);
  });

  it("accepts a valid number", () => {
    expect(validatePhone("+254712345678")).toBe("");
  });
});

describe("mockLogin", () => {
  it("only accepts the mock number", () => {
    expect(mockLogin("+254712345678")).toBe(true);
    expect(mockLogin("+254700000000")).toBe(false);
  });
});
