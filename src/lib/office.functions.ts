import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { getSql } from "@/lib/db";
import {
  checkPassword,
  clearSession,
  hashPassword,
  flag,
  newTotpSecret,
  readSession,
  requestOrigin,
  requireAdmin,
  requireStaff,
  saveChallenge,
  sendResetMail,
  startSession,
  takeChallenge,
  totpQr,
  verifyTotp,
} from "@/lib/office.server";
import type { StaffRow } from "@/lib/office-types";

const username = z
  .string()
  .trim()
  .min(3)
  .max(32)
  .regex(/^[a-zA-Z0-9._-]+$/);
const password = z.string().min(8).max(80);
const email = z.email().max(160);

const fails = new Map<string, { n: number; at: number }>();

function tooMany(key: string) {
  const row = fails.get(key);
  if (!row) return false;
  if (Date.now() - row.at > 15 * 60 * 1000) {
    fails.delete(key);
    return false;
  }
  return row.n >= 8;
}

function markFail(key: string) {
  const row = fails.get(key);
  if (!row || Date.now() - row.at > 15 * 60 * 1000) {
    fails.set(key, { n: 1, at: Date.now() });
    return;
  }
  row.n += 1;
}

export const officeGate = createServerFn({ method: "GET" }).handler(async () => {
  const sql = await getSql();
  const rows = await sql<{ n: number }>`select count(*)::int as n from staff_users`;
  const user = await readSession();
  return { needsAdmin: (rows[0]?.n ?? 0) === 0, user };
});

export const createFirstAdmin = createServerFn({ method: "POST" })
  .validator((input: unknown) => {
    const parsed = z.object({ username, email, password }).safeParse(input);
    if (!parsed.success) throw new Error("invalid");
    return parsed.data;
  })
  .handler(async ({ data }) => {
    const sql = await getSql();
    const existing = await sql<{ n: number }>`select count(*)::int as n from staff_users`;
    if ((existing[0]?.n ?? 0) > 0) throw new Error("exists");
    const secret = newTotpSecret();
    const rows = await sql<{ id: number }>`
      insert into staff_users (username, email, password_hash, role, status, totp_secret, totp_enabled)
      values (
        ${data.username},
        ${data.email.toLowerCase()},
        ${await hashPassword(data.password)},
        'admin',
        'active',
        '',
        false
      )
      returning id
    `;
    const challenge = await saveChallenge(rows[0].id, "enroll", secret, 15);
    const qr = await totpQr(data.username, secret);
    return { step: "enroll" as const, challenge, qr: qr.qr, secret };
  });

export const beginLogin = createServerFn({ method: "POST" })
  .validator((input: unknown) => {
    const parsed = z.object({ username: z.string().trim().min(1).max(32), password }).safeParse(input);
    if (!parsed.success) throw new Error("invalid");
    return parsed.data;
  })
  .handler(async ({ data }) => {
    const key = data.username.toLowerCase();
    if (tooMany(key)) throw new Error("locked");
    const sql = await getSql();
    const rows = await sql<{
      id: number;
      username: string;
      password_hash: string;
      status: string;
      totp_enabled: boolean;
      totp_secret: string;
    }>`
      select id, username, password_hash, status, totp_enabled, totp_secret
      from staff_users
      where lower(username) = ${key}
      limit 1
    `;
    const user = rows[0];
    if (!user || !(await checkPassword(data.password, user.password_hash))) {
      markFail(key);
      throw new Error("bad");
    }
    if (user.status === "pending") throw new Error("pending");
    if (user.status !== "active") throw new Error("disabled");
    fails.delete(key);
    if (!flag(user.totp_enabled)) {
      const secret = user.totp_secret || newTotpSecret();
      if (!user.totp_secret) {
        await sql`update staff_users set totp_secret = ${secret} where id = ${user.id}`;
      }
      const challenge = await saveChallenge(user.id, "enroll", secret, 15);
      const qr = await totpQr(user.username, secret);
      return { step: "enroll" as const, challenge, qr: qr.qr, secret };
    }
    const challenge = await saveChallenge(user.id, "totp", "", 5);
    return { step: "totp" as const, challenge };
  });

export const confirmTotp = createServerFn({ method: "POST" })
  .validator((input: unknown) => {
    const parsed = z
      .object({
        challenge: z.string().min(20),
        code: z.string().trim(),
        purpose: z.enum(["totp", "enroll"]),
      })
      .safeParse(input);
    if (!parsed.success) throw new Error("invalid");
    return parsed.data;
  })
  .handler(async ({ data }) => {
    const challenge = await takeChallenge(data.challenge, data.purpose);
    if (!challenge) throw new Error("expired");
    const sql = await getSql();
    let secret = challenge.payload;
    if (!secret) {
      const rows = await sql<{ totp_secret: string }>`
        select totp_secret from staff_users where id = ${challenge.user_id} limit 1
      `;
      secret = rows[0]?.totp_secret ?? "";
    }
    if (!verifyTotp(secret, data.code)) throw new Error("code");
    if (data.purpose === "enroll") {
      await sql`
        update staff_users
        set totp_secret = ${secret}, totp_enabled = true
        where id = ${challenge.user_id}
      `;
    }
    await startSession(challenge.user_id);
    return { ok: true as const };
  });

export const logoutOffice = createServerFn({ method: "POST" }).handler(async () => {
  await clearSession();
  return { ok: true as const };
});

export const requestAccess = createServerFn({ method: "POST" })
  .validator((input: unknown) => {
    const parsed = z.object({ username, email, password }).safeParse(input);
    if (!parsed.success) throw new Error("invalid");
    return parsed.data;
  })
  .handler(async ({ data }) => {
    const sql = await getSql();
    const count = await sql<{ n: number }>`select count(*)::int as n from staff_users`;
    if ((count[0]?.n ?? 0) === 0) throw new Error("setup");
    try {
      await sql`
        insert into staff_users (username, email, password_hash, role, status)
        values (
          ${data.username},
          ${data.email.toLowerCase()},
          ${await hashPassword(data.password)},
          'staff',
          'pending'
        )
      `;
    } catch (error) {
      const message = error instanceof Error ? error.message : "";
      if (/unique/i.test(message)) throw new Error("taken");
      throw error;
    }
    return { ok: true as const };
  });

export const forgotPassword = createServerFn({ method: "POST" })
  .validator((input: unknown) => {
    const parsed = z.object({ email }).safeParse(input);
    if (!parsed.success) throw new Error("invalid");
    return parsed.data;
  })
  .handler(async ({ data }) => {
    const sql = await getSql();
    const rows = await sql<{ id: number; email: string; status: string }>`
      select id, email, status from staff_users where email = ${data.email.toLowerCase()} limit 1
    `;
    const user = rows[0];
    if (!user || user.status === "pending") return { ok: true as const, mail: "sent" as const };
    const token = await saveChallenge(user.id, "reset", "", 60);
    const origin = requestOrigin();
    const link = `${origin}/recuperar?token=${token}`;
    const mail = await sendResetMail(user.email, link);
    if (!mail.sent) return { ok: false as const, mail: mail.reason };
    return { ok: true as const, mail: "sent" as const };
  });

export const resetPassword = createServerFn({ method: "POST" })
  .validator((input: unknown) => {
    const parsed = z.object({ token: z.string().min(20), password }).safeParse(input);
    if (!parsed.success) throw new Error("invalid");
    return parsed.data;
  })
  .handler(async ({ data }) => {
    const challenge = await takeChallenge(data.token, "reset");
    if (!challenge) throw new Error("expired");
    const sql = await getSql();
    await sql`
      update staff_users
      set password_hash = ${await hashPassword(data.password)}
      where id = ${challenge.user_id}
    `;
    await sql`delete from staff_sessions where user_id = ${challenge.user_id}`;
    return { ok: true as const };
  });

export const listStaff = createServerFn({ method: "GET" }).handler(async () => {
  await requireAdmin();
  const sql = await getSql();
  const rows = await sql<{
    id: number;
    username: string;
    email: string;
    role: string;
    status: string;
    totp_enabled: boolean;
    created_at: unknown;
  }>`
    select id, username, email, role, status, totp_enabled, created_at
    from staff_users
    order by id asc
  `;
  const staff: StaffRow[] = rows.map((row) => ({
    id: row.id,
    username: row.username,
    email: row.email,
    role: row.role === "admin" ? "admin" : "staff",
    status: row.status,
    totpEnabled: flag(row.totp_enabled),
    createdAt: row.created_at instanceof Date ? row.created_at.toISOString() : String(row.created_at ?? ""),
  }));
  return staff;
});

export const addStaff = createServerFn({ method: "POST" })
  .validator((input: unknown) => {
    const parsed = z
      .object({
        username,
        email,
        password,
        role: z.enum(["admin", "staff"]),
      })
      .safeParse(input);
    if (!parsed.success) throw new Error("invalid");
    return parsed.data;
  })
  .handler(async ({ data }) => {
    await requireAdmin();
    const sql = await getSql();
    try {
      await sql`
        insert into staff_users (username, email, password_hash, role, status)
        values (
          ${data.username},
          ${data.email.toLowerCase()},
          ${await hashPassword(data.password)},
          ${data.role},
          'active'
        )
      `;
    } catch (error) {
      const message = error instanceof Error ? error.message : "";
      if (/unique/i.test(message)) throw new Error("taken");
      throw error;
    }
    return { ok: true as const };
  });

export const setStaffStatus = createServerFn({ method: "POST" })
  .validator((input: unknown) => {
    const parsed = z
      .object({
        id: z.number().int().positive(),
        status: z.enum(["pending", "active", "disabled"]),
      })
      .safeParse(input);
    if (!parsed.success) throw new Error("invalid");
    return parsed.data;
  })
  .handler(async ({ data }) => {
    const admin = await requireAdmin();
    if (data.id === admin.id && data.status !== "active") throw new Error("self");
    const sql = await getSql();
    await sql`update staff_users set status = ${data.status} where id = ${data.id}`;
    if (data.status !== "active") {
      await sql`delete from staff_sessions where user_id = ${data.id}`;
    }
    return { ok: true as const };
  });

export type ChurchEvent = {
  id: number;
  title: string;
  eventDate: string;
  timeLabel: string;
  place: string;
  details: string;
};

export const listEvents = createServerFn({ method: "GET" }).handler(async () => {
  const sql = await getSql();
  const rows = await sql<{
    id: number;
    title: string;
    event_date: string;
    time_label: string;
    place: string;
    details: string;
  }>`
    select id, title, event_date, time_label, place, details
    from church_events
    order by event_date asc, id asc
  `;
  return rows.map((row) => ({
    id: row.id,
    title: row.title,
    eventDate: row.event_date,
    timeLabel: row.time_label,
    place: row.place,
    details: row.details,
  }));
});

export const addEvent = createServerFn({ method: "POST" })
  .validator((input: unknown) => {
    const parsed = z
      .object({
        title: z.string().trim().min(2).max(120),
        eventDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
        timeLabel: z.string().trim().max(40).default(""),
        place: z.string().trim().max(120).default(""),
        details: z.string().trim().max(500).default(""),
      })
      .safeParse(input);
    if (!parsed.success) throw new Error("invalid");
    return parsed.data;
  })
  .handler(async ({ data }) => {
    await requireStaff();
    const sql = await getSql();
    await sql`
      insert into church_events (title, event_date, time_label, place, details)
      values (${data.title}, ${data.eventDate}, ${data.timeLabel}, ${data.place}, ${data.details})
    `;
    return { ok: true as const };
  });

export const removeEvent = createServerFn({ method: "POST" })
  .validator((input: unknown) => {
    const parsed = z.object({ id: z.number().int().positive() }).safeParse(input);
    if (!parsed.success) throw new Error("invalid");
    return parsed.data;
  })
  .handler(async ({ data }) => {
    await requireStaff();
    const sql = await getSql();
    await sql`delete from church_events where id = ${data.id}`;
    return { ok: true as const };
  });
