import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { getSql } from "@/lib/db";
import { requireStaff } from "@/lib/office.server";
import { areas, campuses, statuses } from "@/lib/places";

const campusSchema = z.enum(campuses);
const areaSchema = z.enum(areas);
const statusSchema = z.enum(statuses);

const subscribeSchema = z.object({
  name: z.string().trim().min(2).max(80),
  email: z.email().max(160),
  campus: campusSchema,
  locale: z.enum(["es", "en"]),
});

const volunteerSchema = z.object({
  name: z.string().trim().min(2).max(80),
  email: z.email().max(160),
  phone: z.string().trim().max(30).default(""),
  campus: campusSchema,
  area: areaSchema,
  note: z.string().trim().max(500).default(""),
});

const statusUpdateSchema = z.object({
  id: z.number().int().positive(),
  status: statusSchema,
});

const idSchema = z.object({
  id: z.number().int().positive(),
  kind: z.enum(["subscription", "volunteer"]),
});

export type SubscriptionRow = {
  id: number;
  name: string;
  email: string;
  campus: string;
  locale: string;
  mailStatus: string;
  createdAt: string;
};

export type VolunteerRow = {
  id: number;
  name: string;
  email: string;
  phone: string;
  campus: string;
  area: string;
  note: string;
  status: string;
  createdAt: string;
};

function stamp(value: unknown): string {
  if (value instanceof Date) return value.toISOString();
  return String(value ?? "");
}

export const subscribeToNews = createServerFn({ method: "POST" })
  .validator((input: unknown) => {
    const parsed = subscribeSchema.safeParse(input);
    if (!parsed.success) throw new Error("invalid");
    return parsed.data;
  })
  .handler(async ({ data }) => {
    const sql = await getSql();
    const email = data.email.toLowerCase();
    const existing = await sql<{ id: number }>`
      select id from subscriptions where email = ${email} limit 1
    `;
    if (existing.length > 0) {
      await sql`
        update subscriptions
        set name = ${data.name},
            campus = ${data.campus},
            locale = ${data.locale},
            mail_status = 'activo',
            mail_reason = '',
            mail_updated_at = now()
        where email = ${email}
      `;
      return { ok: true as const, already: true };
    }
    await sql`
      insert into subscriptions (name, email, campus, locale)
      values (${data.name}, ${email}, ${data.campus}, ${data.locale})
    `;
    return { ok: true as const, already: false };
  });

export const joinAsVolunteer = createServerFn({ method: "POST" })
  .validator((input: unknown) => {
    const parsed = volunteerSchema.safeParse(input);
    if (!parsed.success) throw new Error("invalid");
    return parsed.data;
  })
  .handler(async ({ data }) => {
    const sql = await getSql();
    const rows = await sql<{ id: number }>`
      insert into volunteers (name, email, phone, campus, area, note)
      values (
        ${data.name},
        ${data.email.toLowerCase()},
        ${data.phone},
        ${data.campus},
        ${data.area},
        ${data.note}
      )
      returning id
    `;
    return { ok: true as const, id: rows[0]?.id ?? 0 };
  });

export const listRegistry = createServerFn({ method: "GET" }).handler(async () => {
  await requireStaff();
  const sql = await getSql();
  const subscriptions = await sql<{
    id: number;
    name: string;
    email: string;
    campus: string;
    locale: string;
    mail_status: string;
    created_at: unknown;
  }>`
    select id, name, email, campus, locale, mail_status, created_at
    from subscriptions
    order by id desc
    limit 200
  `;
  const volunteers = await sql<{
    id: number;
    name: string;
    email: string;
    phone: string;
    campus: string;
    area: string;
    note: string;
    status: string;
    created_at: unknown;
  }>`
    select id, name, email, phone, campus, area, note, status, created_at
    from volunteers
    order by id desc
    limit 200
  `;
  return {
    subscriptions: subscriptions.map((row) => ({
      id: row.id,
      name: row.name,
      email: row.email,
      campus: row.campus,
      locale: row.locale,
      mailStatus: row.mail_status,
      createdAt: stamp(row.created_at),
    })),
    volunteers: volunteers.map((row) => ({
      id: row.id,
      name: row.name,
      email: row.email,
      phone: row.phone,
      campus: row.campus,
      area: row.area,
      note: row.note,
      status: row.status,
      createdAt: stamp(row.created_at),
    })),
  };
});

export const setVolunteerStatus = createServerFn({ method: "POST" })
  .validator((input: unknown) => {
    const parsed = statusUpdateSchema.safeParse(input);
    if (!parsed.success) throw new Error("invalid");
    return parsed.data;
  })
  .handler(async ({ data }) => {
    await requireStaff();
    const sql = await getSql();
    await sql`
      update volunteers set status = ${data.status} where id = ${data.id}
    `;
    return { ok: true as const };
  });

export const removeRegistryRow = createServerFn({ method: "POST" })
  .validator((input: unknown) => {
    const parsed = idSchema.safeParse(input);
    if (!parsed.success) throw new Error("invalid");
    return parsed.data;
  })
  .handler(async ({ data }) => {
    await requireStaff();
    const sql = await getSql();
    if (data.kind === "subscription") {
      await sql`delete from subscriptions where id = ${data.id}`;
    } else {
      await sql`delete from volunteers where id = ${data.id}`;
    }
    return { ok: true as const };
  });
