import { timingSafeEqual } from "node:crypto";
import { getSql } from "@/lib/db";

export type MailFlag = "baja" | "rebote" | "queja";

export type BrevoNotice = {
  event: string;
  email: string;
  messageId: string;
  reason: string;
};

export function mailStatusFor(event: string): MailFlag | null {
  const key = event.replace(/[\s_-]/g, "").toLowerCase();
  if (key === "unsubscribed" || key === "unsubscribe") return "baja";
  if (key === "spam" || key === "complaint") return "queja";
  if (key === "hardbounce" || key === "blocked" || key === "invalid" || key === "invalidemail") {
    return "rebote";
  }
  return null;
}

export function readNotices(body: unknown): BrevoNotice[] {
  const list = Array.isArray(body) ? body : [body];
  const notices: BrevoNotice[] = [];
  for (const item of list) {
    if (!item || typeof item !== "object") continue;
    const row = item as Record<string, unknown>;
    const event = typeof row.event === "string" ? row.event : "";
    const email = typeof row.email === "string" ? row.email.trim().toLowerCase() : "";
    if (!event || !email.includes("@")) continue;
    const message = row["message-id"] ?? row.messageId ?? "";
    notices.push({
      event: event.slice(0, 40),
      email: email.slice(0, 160),
      messageId: String(message).slice(0, 200),
      reason: String(row.reason ?? "").slice(0, 300),
    });
  }
  return notices;
}

function sameSecret(given: string, expected: string) {
  const left = Buffer.from(given);
  const right = Buffer.from(expected);
  if (left.length === 0 || left.length !== right.length) return false;
  return timingSafeEqual(left, right);
}

export function webhookAccess(request: Request): "ok" | "denied" | "unconfigured" {
  const expected = process.env.BREVO_WEBHOOK_TOKEN?.trim() ?? "";
  if (!expected) return "unconfigured";
  const authorization = request.headers.get("authorization") ?? "";
  const bearer = authorization.toLowerCase().startsWith("bearer ")
    ? authorization.slice(7).trim()
    : "";
  const header = request.headers.get("x-brevo-secret") ?? "";
  const token = new URL(request.url).searchParams.get("token") ?? "";
  return [bearer, header, token].some((value) => sameSecret(value, expected)) ? "ok" : "denied";
}

export async function applyBrevoWebhook(notices: BrevoNotice[]) {
  const sql = await getSql();
  let updated = 0;
  for (const notice of notices) {
    const status = mailStatusFor(notice.event);
    if (!status) continue;
    await sql`
      insert into brevo_events (email, event, message_id, reason)
      values (${notice.email}, ${notice.event}, ${notice.messageId}, ${notice.reason})
    `;
    const rows = await sql<{ id: number }>`
      update subscriptions
      set mail_status = ${status},
          mail_reason = ${notice.reason},
          mail_updated_at = now()
      where email = ${notice.email}
      returning id
    `;
    updated += rows.length;
  }
  return { received: notices.length, updated };
}
