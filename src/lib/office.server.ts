import {
  createHmac,
  createHash,
  randomBytes,
  scrypt,
  timingSafeEqual,
} from "node:crypto";
import { promisify } from "node:util";
import {
  deleteCookie,
  getCookie,
  getRequestProtocol,
  getRequestUrl,
  setCookie,
} from "@tanstack/react-start/server";
import QRCode from "qrcode";
import { getSql } from "@/lib/db";
import type { OfficeUser } from "@/lib/office-types";

const scryptAsync = promisify(scrypt);
const COOKIE = "zuriel_office";
const SESSION_DAYS = 12;

const B32 = "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567";

export function hashToken(token: string) {
  return createHash("sha256").update(token).digest("hex");
}

export async function hashPassword(password: string) {
  const salt = randomBytes(16).toString("hex");
  const hash = (await scryptAsync(password, salt, 32)) as Buffer;
  return `scrypt$${salt}$${hash.toString("hex")}`;
}

export async function checkPassword(password: string, stored: string) {
  const [kind, salt, hex] = stored.split("$");
  if (kind !== "scrypt" || !salt || !hex) return false;
  const hash = (await scryptAsync(password, salt, 32)) as Buffer;
  const expected = Buffer.from(hex, "hex");
  if (hash.length !== expected.length) return false;
  return timingSafeEqual(hash, expected);
}

function base32Encode(buf: Buffer) {
  let bits = 0;
  let value = 0;
  let out = "";
  for (const byte of buf) {
    value = (value << 8) | byte;
    bits += 8;
    while (bits >= 5) {
      out += B32[(value >>> (bits - 5)) & 31];
      bits -= 5;
    }
  }
  if (bits > 0) out += B32[(value << (5 - bits)) & 31];
  return out;
}

function base32Decode(input: string) {
  const clean = input.replace(/=+$/g, "").toUpperCase().replace(/\s/g, "");
  let bits = 0;
  let value = 0;
  const out: number[] = [];
  for (const char of clean) {
    const idx = B32.indexOf(char);
    if (idx < 0) continue;
    value = (value << 5) | idx;
    bits += 5;
    if (bits >= 8) {
      out.push((value >>> (bits - 8)) & 255);
      bits -= 8;
    }
  }
  return Buffer.from(out);
}

function hotp(secret: Buffer, counter: number) {
  const buf = Buffer.alloc(8);
  buf.writeBigUInt64BE(BigInt(counter));
  const hmac = createHmac("sha1", secret).update(buf).digest();
  const offset = hmac[hmac.length - 1] & 0x0f;
  const bin = (hmac.readUInt32BE(offset) & 0x7fffffff) % 1_000_000;
  return bin.toString().padStart(6, "0");
}

export function flag(value: unknown) {
  return value === true || value === "t" || value === "true" || value === 1 || value === "1";
}

export function verifyTotp(secret: string, code: string) {
  const digits = code.replace(/\s/g, "");
  if (!/^\d{6}$/.test(digits)) return false;
  const key = base32Decode(secret);
  const counter = Math.floor(Date.now() / 30_000);
  const given = Buffer.from(digits);
  for (const step of [counter - 1, counter, counter + 1]) {
    const expected = Buffer.from(hotp(key, step));
    if (timingSafeEqual(given, expected)) return true;
  }
  return false;
}

export function newTotpSecret() {
  return base32Encode(randomBytes(20));
}

export async function totpQr(username: string, secret: string) {
  const uri = `otpauth://totp/Templo%20Zuriel:${encodeURIComponent(username)}?secret=${secret}&issuer=Templo%20Zuriel&digits=6&period=30`;
  const qr = await QRCode.toDataURL(uri, { margin: 1, width: 240 });
  return { uri, qr };
}

function cookieOptions() {
  let secure = false;
  try {
    secure = getRequestProtocol() === "https";
  } catch {
    secure = false;
  }
  return {
    httpOnly: true,
    sameSite: "lax" as const,
    secure,
    path: "/",
    maxAge: SESSION_DAYS * 24 * 60 * 60,
  };
}

export async function readSession(): Promise<OfficeUser | null> {
  const token = getCookie(COOKIE);
  if (!token) return null;
  const sql = await getSql();
  const rows = await sql<{
    id: number;
    username: string;
    email: string;
    role: string;
    status: string;
    totp_enabled: boolean;
  }>`
    select u.id, u.username, u.email, u.role, u.status, u.totp_enabled
    from staff_sessions s
    join staff_users u on u.id = s.user_id
    where s.token_hash = ${hashToken(token)}
      and s.expires_at > now()
      and u.status = 'active'
    limit 1
  `;
  const row = rows[0];
  if (!row) return null;
  return {
    id: row.id,
    username: row.username,
    email: row.email,
    role: row.role === "admin" ? "admin" : "staff",
    totpEnabled: flag(row.totp_enabled),
  };
}

export async function requireStaff() {
  const user = await readSession();
  if (!user) throw new Error("unauthorized");
  return user;
}

export async function requireAdmin() {
  const user = await requireStaff();
  if (user.role !== "admin") throw new Error("forbidden");
  return user;
}

export async function startSession(userId: number) {
  const token = randomBytes(32).toString("hex");
  const sql = await getSql();
  await sql`
    insert into staff_sessions (token_hash, user_id, expires_at)
    values (${hashToken(token)}, ${userId}, now() + interval '12 days')
  `;
  setCookie(COOKIE, token, cookieOptions());
}

export async function clearSession() {
  const token = getCookie(COOKIE);
  if (token) {
    const sql = await getSql();
    await sql`delete from staff_sessions where token_hash = ${hashToken(token)}`;
  }
  deleteCookie(COOKIE, cookieOptions());
}

export async function saveChallenge(
  userId: number,
  purpose: "totp" | "enroll" | "reset",
  payload = "",
  minutes = 10,
) {
  const token = randomBytes(32).toString("hex");
  const sql = await getSql();
  await sql`
    delete from auth_challenges
    where user_id = ${userId} and purpose = ${purpose}
  `;
  await sql`
    insert into auth_challenges (token_hash, user_id, purpose, payload, expires_at)
    values (
      ${hashToken(token)},
      ${userId},
      ${purpose},
      ${payload},
      now() + (${minutes} * interval '1 minute')
    )
  `;
  return token;
}

export async function takeChallenge(token: string, purpose: string) {
  const sql = await getSql();
  const rows = await sql<{ user_id: number; payload: string }>`
    delete from auth_challenges
    where token_hash = ${hashToken(token)}
      and purpose = ${purpose}
      and expires_at > now()
    returning user_id, payload
  `;
  return rows[0] ?? null;
}

export async function sendResetMail(to: string, link: string) {
  const key = process.env.BREVO_API_KEY;
  const sender = process.env.BREVO_SENDER_EMAIL;
  if (!key || !sender) return { sent: false as const, reason: "unconfigured" as const };
  const response = await fetch("https://api.brevo.com/v3/smtp/email", {
    method: "POST",
    headers: {
      "api-key": key,
      accept: "application/json",
      "content-type": "application/json",
    },
    body: JSON.stringify({
      sender: {
        email: sender,
        name: process.env.BREVO_SENDER_NAME || "Templo Zuriel",
      },
      to: [{ email: to }],
      subject: "Recuperar acceso · Templo Zuriel",
      htmlContent: `<p>Recibimos una solicitud para restablecer la contraseña de la oficina de Templo Zuriel.</p><p><a href="${link}">Elegir una nueva contraseña</a></p><p>El enlace vence en una hora. Si no fuiste tú, ignora este mensaje.</p>`,
    }),
  });
  if (!response.ok) return { sent: false as const, reason: "failed" as const };
  return { sent: true as const };
}

export function requestOrigin() {
  try {
    return new URL(getRequestUrl()).origin;
  } catch {
    return "";
  }
}
