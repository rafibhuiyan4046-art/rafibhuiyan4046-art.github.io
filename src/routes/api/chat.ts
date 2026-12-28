import { GatewayError, streamResponse } from "@lovable.dev/ai-gateway";
import { createFileRoute } from "@tanstack/react-router";

import { assistantInstructions } from "@/lib/assistant.server";
import { chatRequestSchema } from "@/lib/chat.schema";

function fail(status: number, error: string) {
  return Response.json({ error }, { status, headers: { "Cache-Control": "no-store" } });
}

export const Route = createFileRoute("/api/chat")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        let body: unknown;
        try {
          body = await request.json();
        } catch {
          return fail(400, "invalid");
        }
        const parsed = chatRequestSchema.safeParse(body);
        if (!parsed.success) return fail(400, "invalid");

        let events;
        try {
          events = await streamResponse({
            model: "openai/gpt-6.1-sol",
            instructions: assistantInstructions(),
            reasoning: { effort: "low" },
            max_output_tokens: 1500,
            input: parsed.data.messages.map((m) => ({ role: m.role, content: m.text })),
          });
        } catch (err) {
          if (err instanceof GatewayError) {
            console.error("chat assistant failed", err.code, err.httpStatus, err.ids);
            if (err.httpStatus === 429) return fail(429, "busy");
            if (err.httpStatus === 402) return fail(503, "unavailable");
          } else {
            console.error("chat assistant failed", err);
          }
          return fail(502, "failed");
        }

        const encoder = new TextEncoder();
        const stream = new ReadableStream<Uint8Array>({
          async start(controller) {
            try {
              for await (const event of events) {
                if (event.type === "response.output_text.delta") {
                  controller.enqueue(encoder.encode(event.delta));
                }
              }
              controller.close();
            } catch (err) {
              if (err instanceof GatewayError) {
                console.error("chat assistant stream failed", err.code, err.ids);
              } else {
                console.error("chat assistant stream failed", err);
              }
              controller.error(err);
            }
          },
        });
        return new Response(stream, {
          headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" },
        });
      },
    },
  },
});
