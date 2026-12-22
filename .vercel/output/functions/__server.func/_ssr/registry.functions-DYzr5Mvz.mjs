import { a as object, i as number, n as email, o as string, t as _enum } from "../_libs/zod.mjs";
import { n as TSS_SERVER_FUNCTION, r as getServerFnById, t as createServerFn } from "./ssr.mjs";
import { i as statuses, n as campuses, t as areas } from "./places-CiIqlH9U.mjs";
// node_modules/.nitro/vite/services/ssr/assets/registry.functions-DYzr5Mvz.js
var createSsrRpc = (functionId) => {
	const url = "/_serverFn/" + functionId;
	const serverFnMeta = { id: functionId };
	const fn = async (...args) => {
		return (await getServerFnById(functionId, { origin: "server" }))(...args);
	};
	return Object.assign(fn, {
		url,
		serverFnMeta,
		[TSS_SERVER_FUNCTION]: true
	});
};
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
var subscribeToNews = createServerFn({ method: "POST" }).validator((input) => {
	const parsed = subscribeSchema.safeParse(input);
	if (!parsed.success) throw new Error("invalid");
	return parsed.data;
}).handler(createSsrRpc("d0d6667045b84b778d688aeab545de62393916471274fd944d2d040f633476fe"));
var joinAsVolunteer = createServerFn({ method: "POST" }).validator((input) => {
	const parsed = volunteerSchema.safeParse(input);
	if (!parsed.success) throw new Error("invalid");
	return parsed.data;
}).handler(createSsrRpc("171a72fc43d92f2429972c04d1527c0b1bda882d0ce01e3716d3e0a2f58b2dd2"));
var listRegistry = createServerFn({ method: "GET" }).handler(createSsrRpc("1a491a5e10418cfc72e7111f1742c36863eb1974876b74f344fb62fbfc561074"));
var setVolunteerStatus = createServerFn({ method: "POST" }).validator((input) => {
	const parsed = statusUpdateSchema.safeParse(input);
	if (!parsed.success) throw new Error("invalid");
	return parsed.data;
}).handler(createSsrRpc("03930059e8a626515c7344fe182a02b43c423707fa509e0b7ccbb0b7c4a0f9da"));
var removeRegistryRow = createServerFn({ method: "POST" }).validator((input) => {
	const parsed = idSchema.safeParse(input);
	if (!parsed.success) throw new Error("invalid");
	return parsed.data;
}).handler(createSsrRpc("6e5b96dc0aaf41f052ef880facaac54f047f608184c428613f44834af5e9aac2"));
export { subscribeToNews as a, setVolunteerStatus as i, listRegistry as n, removeRegistryRow as r, joinAsVolunteer as t };
