import { z } from "zod";

// Limits for one request to the chat assistant, so nobody can send huge conversations.
export const MAX_CHAT_MESSAGE_LENGTH = 1000;
export const MAX_CHAT_MESSAGES = 20;

export const chatRequestSchema = z.object({
  messages: z
    .array(
      z.object({
        role: z.enum(["user", "assistant"]),
        text: z.string().trim().min(1).max(8000),
      }),
    )
    .min(1)
    .max(MAX_CHAT_MESSAGES)
    .refine((list) => list.at(-1)?.role === "user", "The last message must be from the visitor.")
    .refine(
      (list) => list.every((m) => m.role !== "user" || m.text.length <= MAX_CHAT_MESSAGE_LENGTH),
      "A message is too long.",
    ),
});

export type ChatRequest = z.infer<typeof chatRequestSchema>;
