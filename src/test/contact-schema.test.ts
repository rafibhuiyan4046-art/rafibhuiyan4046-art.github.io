import { describe, expect, it } from "vitest";

import { contactSchema } from "@/lib/contact.schema";

const valid = { name: "Sara", email: "sara@example.com", message: "Hello, I would like to talk." };

describe("contact form rules", () => {
  it("accepts a complete message", () => {
    expect(contactSchema.safeParse(valid).success).toBe(true);
  });
  it("rejects an invalid email", () => {
    expect(contactSchema.safeParse({ ...valid, email: "not-an-email" }).success).toBe(false);
  });
  it("rejects an empty name and a too-short message", () => {
    expect(contactSchema.safeParse({ ...valid, name: "  " }).success).toBe(false);
    expect(contactSchema.safeParse({ ...valid, message: "Hi" }).success).toBe(false);
  });
});
