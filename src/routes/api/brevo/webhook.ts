import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/api/brevo/webhook")({
  server: {
    handlers: {
      GET: () => Response.json({ ok: true }),
      POST: async ({ request }) => {
        const { applyBrevoWebhook, readNotices, webhookAccess } = await import("@/lib/brevo.server");
        const access = webhookAccess(request);
        if (access === "unconfigured") {
          return Response.json({ ok: false, error: "unconfigured" }, { status: 503 });
        }
        if (access === "denied") {
          return Response.json({ ok: false, error: "denied" }, { status: 401 });
        }
        let body: unknown;
        try {
          body = await request.json();
        } catch {
          return Response.json({ ok: false, error: "invalid" }, { status: 400 });
        }
        const result = await applyBrevoWebhook(readNotices(body));
        return Response.json({ ok: true, ...result });
      },
    },
  },
});
