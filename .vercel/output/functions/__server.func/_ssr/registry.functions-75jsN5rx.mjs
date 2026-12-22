import { a as object, i as number, n as email, o as string, t as _enum } from "../_libs/zod.mjs";
import { n as TSS_SERVER_FUNCTION, t as createServerFn } from "./ssr.mjs";
import { i as statuses, n as campuses, t as areas } from "./places-CiIqlH9U.mjs";
// node_modules/.nitro/vite/services/ssr/assets/registry.functions-75jsN5rx.js
var createServerRpc = (serverFnMeta, splitImportFn) => {
	const url = "/_serverFn/" + serverFnMeta.id;
	return Object.assign(splitImportFn, {
		url,
		serverFnMeta,
		[TSS_SERVER_FUNCTION]: true
	});
};
var _0002_registry_default = "create table if not exists subscriptions (\n  id         serial primary key,\n  name       text not null,\n  email      text not null unique,\n  campus     text not null,\n  locale     text not null default 'es',\n  created_at timestamptz not null default now()\n);\n\ncreate table if not exists volunteers (\n  id         serial primary key,\n  name       text not null,\n  email      text not null,\n  phone      text not null default '',\n  campus     text not null,\n  area       text not null,\n  note       text not null default '',\n  status     text not null default 'nuevo',\n  created_at timestamptz not null default now()\n);\n\ncreate index if not exists volunteers_created_idx on volunteers (created_at desc);\n";
/**
* Migration bookkeeping shared by the two appliers — `scripts/migrate.mjs`
* (deploy, `readdir`) and `src/lib/db.ts` (PGLite preview, `import.meta.glob`).
*
* Applied files are keyed by BASENAME, so the same file applies once no matter
* which directory it is globbed from. That is what makes the auth schema safe to
* copy from `migrations/auth/` into `migrations/` when an app turns sign-in on:
* a database that already has `0001_auth.sql` will not re-run it.
*
* Neither applier descends into subdirectories, so `migrations/auth/*.sql` is
* out of scope for both until it is copied up.
*/
/**
* The `_migrations` key for a migration path (or bare filename).
* @param {string} path
* @returns {string}
*/
function migrationName(path) {
	return path.split("/").pop() ?? path;
}
/**
* @param {string} path
* @returns {boolean}
*/
function isMigrationFile(path) {
	return path.endsWith(".sql");
}
/**
* Migrations in `paths` that are not yet in `applied`, in apply order.
* Non-`.sql` entries (a `readdir` also yields `migrations/auth/`) are dropped.
* @param {Iterable<string>} paths
* @param {Iterable<string>} applied
* @returns {Array<{ name: string, path: string }>}
*/
function pendingMigrations(paths, applied) {
	const done = new Set(applied);
	return [...paths].filter(isMigrationFile).map((path) => ({
		name: migrationName(path),
		path
	})).sort((a, b) => a.name.localeCompare(b.name)).filter(({ name }) => !done.has(name));
}
var rawDatabaseUrl = typeof process !== "undefined" ? process.env.DATABASE_URL : void 0;
var databaseUrl = rawDatabaseUrl && rawDatabaseUrl.trim() ? rawDatabaseUrl : void 0;
/**
* Active backend: real **Neon** when `DATABASE_URL` is set (deployed / configured
* sandbox), otherwise a local embedded **PGLite** (Postgres compiled to WASM) so
* the app has a working database even with nothing configured — the live preview
* included. Swap in Neon later by just setting `DATABASE_URL`; no code changes.
*/
var dbSource = databaseUrl ? "neon" : "pglite";
/**
* Init state lives on globalThis as promises: dev HMR creates new instances of
* this module, and two instances racing module-level state would open a second
* pool or run two concurrent PGLite migration passes (whose duplicate
* `_migrations` insert rejects — and would get memoized, poisoning every later
* `getSql()`). A failed init clears its slot so the next call retries.
*/
var globalRef = globalThis;
/**
* Result-type parity: Postgres sends every value as text plus a type OID — the
* JS value is the DRIVER's parsing choice, and pg and PGLite disagree (pg:
* int8 -> string, date -> local-midnight Date; PGLite: int8 -> BigInt, which
* JSON.stringify rejects, date -> UTC Date). Normalize both so preview and
* production return identical, JSON-safe shapes:
*   int8/bigint (incl. count(*)) -> number (past 2^53 loses precision — cast
*                                   `::text` if you ever need huge integers)
*   date                         -> 'YYYY-MM-DD' string
*   interval                     -> Postgres interval text
* numeric already comes back as a string on both (arbitrary precision).
*/
var OID_INT8 = 20;
var OID_DATE = 1082;
var OID_INTERVAL = 1186;
var identity = (v) => v;
/** Wrap a query runner in the tagged-template + `.query()` `Sql` surface. */
function toSql(run) {
	const sql = (async (strings, ...values) => {
		let text = strings[0];
		for (let i = 0; i < values.length; i += 1) text += `$${i + 1}${strings[i + 1]}`;
		return run(text, values);
	});
	sql.query = (text, params = []) => run(text, params);
	return sql;
}
function createNeonSql() {
	globalRef.__pgSqlPromise__ ??= (async () => {
		const { Pool, types } = await import("../_libs/pg.mjs");
		types.setTypeParser(OID_INT8, Number);
		types.setTypeParser(OID_DATE, identity);
		types.setTypeParser(OID_INTERVAL, identity);
		const pool = new Pool({ connectionString: databaseUrl });
		return toSql(async (text, params) => {
			return (await pool.query(text, params)).rows;
		});
	})().catch((err) => {
		globalRef.__pgSqlPromise__ = void 0;
		throw err;
	});
	return globalRef.__pgSqlPromise__;
}
async function createPgliteSql() {
	globalRef.__pgliteInstance__ ??= (async () => {
		const { PGlite } = await import("../_libs/electric-sql__pglite.mjs").then((n) => n.t);
		const pg = new PGlite({ parsers: {
			[OID_INT8]: Number,
			[OID_DATE]: identity,
			[OID_INTERVAL]: identity
		} });
		await pg.waitReady;
		await pg.exec("create table if not exists _migrations (name text primary key, applied_at timestamptz not null default now())");
		return pg;
	})().catch((err) => {
		globalRef.__pgliteInstance__ = void 0;
		throw err;
	});
	const pg = await globalRef.__pgliteInstance__;
	const migrate = async () => {
		const migrations = /* #__PURE__ */ Object.assign({ "/migrations/0002_registry.sql": _0002_registry_default });
		const done = (await pg.query("select name from _migrations")).rows.map((r) => r.name);
		for (const { name, path } of pendingMigrations(Object.keys(migrations), done)) await pg.transaction(async (tx) => {
			await tx.exec(migrations[path]);
			await tx.query("insert into _migrations (name) values ($1)", [name]);
		});
	};
	const pass = (globalRef.__pgliteMigrateChain__ ?? Promise.resolve()).catch(() => void 0).then(migrate);
	globalRef.__pgliteMigrateChain__ = pass;
	await pass;
	return toSql(async (text, params) => {
		return (await pg.query(text, params)).rows;
	});
}
var sqlPromise = null;
async function createSql() {
	if (typeof window !== "undefined") throw new Error("@/lib/db is server-only — call getSql() from a createServerFn handler or a server route loader, never from client code.");
	return dbSource === "neon" ? createNeonSql() : createPgliteSql();
}
/**
* Get the shared, **server-only** SQL client. Neon when `DATABASE_URL` is set,
* otherwise the local PGLite fallback. Memoized — safe to call per request.
*
* Schema comes from `migrations/*.sql`, auto-applied before the first query on
* both backends — define tables there, never inline in server functions.
*/
function getSql() {
	sqlPromise ??= createSql().catch((err) => {
		sqlPromise = null;
		throw err;
	});
	return sqlPromise;
}
/**
* Finish DB bootstrap before the server handles traffic.
*
* - **PGLite** (preview / no `DATABASE_URL`): open the in-memory DB and apply
*   `migrations/*.sql`. Idempotent — concurrent callers share one promise.
* - **Neon**: no-op (pool is created lazily on first query).
*
* Vite `configureServer` awaits this at dev startup; production imports of this
* module kick it off immediately (see bottom of file).
*/
function ensureDbReady() {
	if (dbSource !== "pglite") return Promise.resolve();
	return getSql().then(() => void 0);
}
var globalBoot = globalThis;
if (typeof window === "undefined" && dbSource === "pglite") globalBoot.__pgBootstrapPromise__ ??= ensureDbReady().catch((err) => {
	globalBoot.__pgBootstrapPromise__ = void 0;
	console.error("[db] PGLite bootstrap failed:", err);
	throw err;
});
var campusSchema = _enum(campuses);
var areaSchema = _enum(areas);
var statusSchema = _enum(statuses);
var subscribeSchema = object({
	name: string().trim().min(2).max(80),
	email: email().max(160),
	campus: campusSchema,
	locale: _enum(["es", "en"])
});
var volunteerSchema = object({
	name: string().trim().min(2).max(80),
	email: email().max(160),
	phone: string().trim().max(30).default(""),
	campus: campusSchema,
	area: areaSchema,
	note: string().trim().max(500).default("")
});
var statusUpdateSchema = object({
	id: number().int().positive(),
	status: statusSchema
});
var idSchema = object({
	id: number().int().positive(),
	kind: _enum(["subscription", "volunteer"])
});
function stamp(value) {
	if (value instanceof Date) return value.toISOString();
	return String(value ?? "");
}
var subscribeToNews_createServerFn_handler = createServerRpc({
	id: "d0d6667045b84b778d688aeab545de62393916471274fd944d2d040f633476fe",
	name: "subscribeToNews",
	filename: "src/lib/registry.functions.ts"
}, (opts) => subscribeToNews.__executeServer(opts));
var subscribeToNews = createServerFn({ method: "POST" }).validator((input) => {
	const parsed = subscribeSchema.safeParse(input);
	if (!parsed.success) throw new Error("invalid");
	return parsed.data;
}).handler(subscribeToNews_createServerFn_handler, async ({ data }) => {
	const sql = await getSql();
	const email = data.email.toLowerCase();
	if ((await sql`
      select id from subscriptions where email = ${email} limit 1
    `).length > 0) {
		await sql`
        update subscriptions
        set name = ${data.name}, campus = ${data.campus}, locale = ${data.locale}
        where email = ${email}
      `;
		return {
			ok: true,
			already: true
		};
	}
	await sql`
      insert into subscriptions (name, email, campus, locale)
      values (${data.name}, ${email}, ${data.campus}, ${data.locale})
    `;
	return {
		ok: true,
		already: false
	};
});
var joinAsVolunteer_createServerFn_handler = createServerRpc({
	id: "171a72fc43d92f2429972c04d1527c0b1bda882d0ce01e3716d3e0a2f58b2dd2",
	name: "joinAsVolunteer",
	filename: "src/lib/registry.functions.ts"
}, (opts) => joinAsVolunteer.__executeServer(opts));
var joinAsVolunteer = createServerFn({ method: "POST" }).validator((input) => {
	const parsed = volunteerSchema.safeParse(input);
	if (!parsed.success) throw new Error("invalid");
	return parsed.data;
}).handler(joinAsVolunteer_createServerFn_handler, async ({ data }) => {
	return {
		ok: true,
		id: (await (await getSql())`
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
    `)[0]?.id ?? 0
	};
});
var listRegistry_createServerFn_handler = createServerRpc({
	id: "1a491a5e10418cfc72e7111f1742c36863eb1974876b74f344fb62fbfc561074",
	name: "listRegistry",
	filename: "src/lib/registry.functions.ts"
}, (opts) => listRegistry.__executeServer(opts));
var listRegistry = createServerFn({ method: "GET" }).handler(listRegistry_createServerFn_handler, async () => {
	const sql = await getSql();
	const subscriptions = await sql`
    select id, name, email, campus, locale, created_at
    from subscriptions
    order by id desc
    limit 200
  `;
	const volunteers = await sql`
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
			createdAt: stamp(row.created_at)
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
			createdAt: stamp(row.created_at)
		}))
	};
});
var setVolunteerStatus_createServerFn_handler = createServerRpc({
	id: "03930059e8a626515c7344fe182a02b43c423707fa509e0b7ccbb0b7c4a0f9da",
	name: "setVolunteerStatus",
	filename: "src/lib/registry.functions.ts"
}, (opts) => setVolunteerStatus.__executeServer(opts));
var setVolunteerStatus = createServerFn({ method: "POST" }).validator((input) => {
	const parsed = statusUpdateSchema.safeParse(input);
	if (!parsed.success) throw new Error("invalid");
	return parsed.data;
}).handler(setVolunteerStatus_createServerFn_handler, async ({ data }) => {
	await (await getSql())`
      update volunteers set status = ${data.status} where id = ${data.id}
    `;
	return { ok: true };
});
var removeRegistryRow_createServerFn_handler = createServerRpc({
	id: "6e5b96dc0aaf41f052ef880facaac54f047f608184c428613f44834af5e9aac2",
	name: "removeRegistryRow",
	filename: "src/lib/registry.functions.ts"
}, (opts) => removeRegistryRow.__executeServer(opts));
var removeRegistryRow = createServerFn({ method: "POST" }).validator((input) => {
	const parsed = idSchema.safeParse(input);
	if (!parsed.success) throw new Error("invalid");
	return parsed.data;
}).handler(removeRegistryRow_createServerFn_handler, async ({ data }) => {
	const sql = await getSql();
	if (data.kind === "subscription") await sql`delete from subscriptions where id = ${data.id}`;
	else await sql`delete from volunteers where id = ${data.id}`;
	return { ok: true };
});
export { joinAsVolunteer_createServerFn_handler, listRegistry_createServerFn_handler, removeRegistryRow_createServerFn_handler, setVolunteerStatus_createServerFn_handler, subscribeToNews_createServerFn_handler };
