import { describe, expect, it } from "vitest";

import { chatRequestSchema, MAX_CHAT_MESSAGE_LENGTH, MAX_CHAT_MESSAGES } from "@/lib/chat.schema";
import { profile, profileFacts } from "@/lib/profile";

describe("chat request rules", () => {
  it("accepts a normal question", () => {
    expect(chatRequestSchema.safeParse({ messages: [{ role: "user", text: "Who is Rafi?" }] }).success).toBe(true);
  });
  it("rejects a visitor message over the length limit", () => {
    const text = "a".repeat(MAX_CHAT_MESSAGE_LENGTH + 1);
    expect(chatRequestSchema.safeParse({ messages: [{ role: "user", text }] }).success).toBe(false);
  });
  it("rejects a conversation over the message limit", () => {
    const messages = Array.from({ length: MAX_CHAT_MESSAGES + 1 }, () => ({ role: "user", text: "hi" }));
    expect(chatRequestSchema.safeParse({ messages }).success).toBe(false);
  });
  it("rejects a conversation that does not end with the visitor", () => {
    expect(chatRequestSchema.safeParse({ messages: [{ role: "assistant", text: "hi" }] }).success).toBe(false);
  });
});

describe("assistant facts", () => {
  it("include the semester, contact details and no invented projects", () => {
    const facts = profileFacts();
    expect(facts).toContain(`${profile.semester} semester`);
    expect(facts).toContain("https://wa.me/8801855351188");
    expect(facts).toContain("https://www.facebook.com/rafi.bhuiyan.1188");
    expect(facts).toContain("None published yet");
    expect(facts).not.toContain("C Programming");
  });
});
