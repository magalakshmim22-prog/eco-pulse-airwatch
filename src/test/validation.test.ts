import { describe, expect, it } from "vitest";
import { registerSchema, contactSchema } from "@/lib/validation";

describe("registration rules", () => {
  const ok = { name: "Asha", email: "a@b.co", password: "Secret123", confirm: "Secret123" };
  it("accepts a valid sign-up", () => expect(registerSchema.safeParse(ok).success).toBe(true));
  it("rejects mismatched passwords", () => expect(registerSchema.safeParse({ ...ok, confirm: "Other123" }).success).toBe(false));
  it("requires a number in the password", () => expect(registerSchema.safeParse({ ...ok, password: "Secretabc", confirm: "Secretabc" }).success).toBe(false));
});
describe("feedback rules", () => {
  it("requires a rating", () =>
    expect(contactSchema.safeParse({ name: "Asha", email: "a@b.co", type: "feedback", rating: 0, message: "Great work team!" }).success).toBe(false));
});
