import { o as __toESM } from "../_runtime.mjs";
import { Kt as require_react, _ as createRootRoute, b as require_jsx_runtime, d as HeadContent, g as createFileRoute, h as lazyRouteComponent, m as Outlet, p as createRouter, u as Scripts, v as Link, y as useRouter } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as object, i as number, o as string, r as literal, s as union } from "../_libs/zod.mjs";
import { r as places } from "./places-CiIqlH9U.mjs";
// node_modules/.nitro/vite/services/ssr/assets/router-CC0l9U_I.js
var import_jsx_runtime = require_jsx_runtime();
var import_react = /* @__PURE__ */ __toESM(require_react());
var __defProp = Object.defineProperty;
var __exportAll = (all, flags) => {
	let target = Object.setPrototypeOf({}, null);
	for (var name in all) __defProp(target, name, {
		get: all[name],
		enumerable: true
	});
	if (!(flags & 1)) __defProp(target, Symbol.toStringTag, { value: "Module" });
	return flags & 2 ? target : Object.preventExtensions(target);
};
var FALLBACK_MESSAGE = "An unexpected error occurred. Try reloading the page.";
function errorMessage(error) {
	if (error instanceof Error && error.message) return error.message;
	if (typeof error === "string" && error) return error;
	return FALLBACK_MESSAGE;
}
function AppErrorComponent({ error }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "flex min-h-screen flex-col items-center justify-center gap-3 bg-paper px-6 text-center text-ink",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs font-medium tracking-widest text-dove uppercase",
				children: "Templo Zuriel"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "font-display text-2xl",
				children: "Something went wrong"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "max-w-md text-sm break-words text-ink-soft",
				children: errorMessage(error)
			})
		]
	});
}
/**
* Path-based preview hosts serve the dev server under `/{port_id}/` and strip
* that prefix before forwarding, so SSR sees `/` while the browser URL keeps the
* prefix. TanStack Start resets `basepath` on hydration, so a `rewrite` keeps
* client routing and generated links aligned with the public URL.
*/
var PATH_BASED_PREVIEW_HOSTS = /* @__PURE__ */ new Set([
	"preview.grok.genai.mil",
	"preview.grok.mil",
	"preview.grokgsac.com"
]);
var PORT_ID_PREFIX = /^\/hds-[a-z0-9]+-\d+-[a-z0-9]+(?=\/|$)/i;
function previewPathPrefix(hostname, pathname) {
	if (!PATH_BASED_PREVIEW_HOSTS.has(hostname.toLowerCase())) return void 0;
	return PORT_ID_PREFIX.exec(pathname)?.[0];
}
function prefixRewrite(prefix) {
	return {
		input: ({ url }) => {
			if (url.pathname === prefix) url.pathname = "/";
			else if (url.pathname.startsWith(`${prefix}/`)) url.pathname = url.pathname.slice(prefix.length);
			return url;
		},
		output: ({ url }) => {
			url.pathname = `${prefix}${url.pathname}`;
			return url;
		}
	};
}
function previewPathRewrite() {
	if (typeof window === "undefined") return void 0;
	const prefix = previewPathPrefix(window.location.hostname, window.location.pathname);
	return prefix ? prefixRewrite(prefix) : void 0;
}
/**
* App-wide client provider mounted once near the root (in `src/routes/__root.tsx`):
*
*   <AuthProvider><Outlet /></AuthProvider>
*
* Better Auth's React client (`@/lib/auth/client`) needs NO context provider —
* its `useSession()` works standalone — so this is a passthrough today. It's
* kept as the single, stable mount point for any future client-side providers
* (e.g. a toast or theme provider) without churning the root shell.
*/
function AuthProvider({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children });
}
var CONNECTOR_TOKEN_READY_EVENT = "grok:connector-token-ready";
function isGrokEmbedderOrigin(origin) {
	try {
		const url = new URL(origin);
		if (url.protocol !== "https:" && url.protocol !== "http:") return false;
		const host = url.hostname.toLowerCase();
		if (host === "grok.com" || host.endsWith(".grok.com")) return true;
		if (host === "localhost" || host === "127.0.0.1" || host === "[::1]") return true;
		return false;
	} catch {
		return false;
	}
}
function isSandboxPreviewGuestHost(hostname) {
	const host = hostname.toLowerCase();
	return host === "grok-sandbox.com" || host.endsWith(".grok-sandbox.com");
}
function isRemintPreviewPair(guestHost, parentHost) {
	const guest = guestHost.toLowerCase();
	const parent = parentHost.toLowerCase();
	const i = guest.indexOf(".preview.");
	if (i <= 0) return false;
	const label = guest.slice(0, i);
	const rest = guest.slice(i + 9);
	if (label.includes(".") || !rest.includes(".")) return false;
	return parent === rest || parent === `grok.${rest}`;
}
function resolveParentEmbedderOrigin(parentIsSelf, referrer, ancestorOrigin, guestHostname = "") {
	if (parentIsSelf) return null;
	for (const candidate of [referrer, ancestorOrigin ?? ""].filter(Boolean)) try {
		const url = new URL(candidate.includes("://") ? candidate : `https://${candidate}`);
		if (url.protocol !== "https:" && url.protocol !== "http:") continue;
		if (isGrokEmbedderOrigin(url.origin)) return url.origin;
		if (isSandboxPreviewGuestHost(guestHostname) || isRemintPreviewPair(guestHostname, url.hostname)) return url.origin;
	} catch {}
	return null;
}
/**
* Guest side of the grok-web ↔ sandbox preview postMessage bridge.
*
* Activates only when this page is framed by an allowlisted Grok embedder.
* Top-level runs (download/export, local `npm run dev`, deployed sites) noop.
*/
var PREVIEW_BRIDGE_CHANNEL = "grok-preview-bridge";
var EnvelopeSchema = object({
	channel: literal(PREVIEW_BRIDGE_CHANNEL),
	version: number().int().positive(),
	type: string().min(1)
});
var HelloSchema = EnvelopeSchema.extend({ type: literal("hello") });
var NavigateSchema = EnvelopeSchema.extend({
	type: literal("navigate"),
	path: string().min(1)
});
var HistorySchema = EnvelopeSchema.extend({
	type: literal("history"),
	delta: union([literal(-1), literal(1)])
});
var ConnectorTokenReadySchema = EnvelopeSchema.extend({ type: literal("connector-token-ready") });
function isSafeBridgePath(path) {
	if (!path.startsWith("/") || path.startsWith("//") || path.includes("\\")) return false;
	try {
		return new URL(path, "https://preview.invalid").origin === "https://preview.invalid";
	} catch {
		return false;
	}
}
/**
* Origin of the Grok embedder framing this page, or null when the page runs
* top-level (download/export, local `npm run dev`, deployed sites) or under a
* non-Grok parent. Client-only; null during SSR.
*/
function resolveCurrentEmbedderOrigin() {
	if (typeof window === "undefined") return null;
	const ancestorOrigin = typeof location.ancestorOrigins !== "undefined" && location.ancestorOrigins.length > 0 ? location.ancestorOrigins[0] : null;
	return resolveParentEmbedderOrigin(window.parent === window, document.referrer, ancestorOrigin, window.location.hostname);
}
/**
* Install host↔guest messaging. Returns a dispose function.
* Noops (returns a no-op dispose) when not embedded under a Grok parent.
*/
function installPreviewHostBridge(options = {}) {
	const parentOrigin = resolveCurrentEmbedderOrigin();
	if (parentOrigin === null) return () => {};
	const ROOT_STATE_KEY = "__grokPreviewBridgeRoot";
	const originalPushState = window.history.pushState.bind(window.history);
	const originalReplaceState = window.history.replaceState.bind(window.history);
	const isAtHistoryRoot = () => {
		const state = window.history.state;
		return Boolean(state && typeof state === "object" && state[ROOT_STATE_KEY] === true);
	};
	try {
		const current = window.history.state;
		if (!(current !== null && typeof current === "object" && Object.prototype.hasOwnProperty.call(current, ROOT_STATE_KEY))) {
			const isRoot = window.history.length <= 1;
			originalReplaceState(current && typeof current === "object" ? {
				...current,
				[ROOT_STATE_KEY]: isRoot
			} : { [ROOT_STATE_KEY]: isRoot }, "", window.location.href);
		}
	} catch {}
	const post = (message) => {
		window.parent.postMessage(message, parentOrigin);
	};
	const reportLocation = () => {
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "location",
			path: window.location.pathname || "/",
			search: window.location.search,
			hash: window.location.hash
		});
	};
	const reportRoutes = () => {
		const paths = options.getRoutePaths?.() ?? [];
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "routes",
			paths
		});
	};
	const defaultNavigate = (path) => {
		if (!isSafeBridgePath(path)) return;
		try {
			const url = new URL(path, window.location.origin);
			if (url.origin !== window.location.origin) return;
			const next = `${url.pathname}${url.search}${url.hash}`;
			window.history.pushState(window.history.state, "", next);
			window.dispatchEvent(new PopStateEvent("popstate", { state: window.history.state }));
		} catch {}
	};
	const navigate = (path) => {
		if (!isSafeBridgePath(path)) return;
		if (options.navigate) {
			options.navigate(path);
			return;
		}
		defaultNavigate(path);
	};
	const announce = () => {
		reportLocation();
		reportRoutes();
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "ready"
		});
	};
	const onHello = (data) => {
		if (!HelloSchema.safeParse(data).success) return;
		announce();
	};
	const onNavigate = (data) => {
		const parsed = NavigateSchema.safeParse(data);
		if (!parsed.success) return;
		navigate(parsed.data.path);
		queueMicrotask(reportLocation);
	};
	const onHistory = (data) => {
		const parsed = HistorySchema.safeParse(data);
		if (!parsed.success) return;
		if (parsed.data.delta === -1 && isAtHistoryRoot()) return;
		window.history.go(parsed.data.delta);
	};
	const onConnectorTokenReady = (data) => {
		if (!ConnectorTokenReadySchema.safeParse(data).success) return;
		window.dispatchEvent(new Event(CONNECTOR_TOKEN_READY_EVENT));
	};
	const hostMessageHandlers = /* @__PURE__ */ new Map([
		["hello", onHello],
		["navigate", onNavigate],
		["history", onHistory],
		["connector-token-ready", onConnectorTokenReady]
	]);
	const onMessage = (event) => {
		if (event.source !== window.parent) return;
		if (event.origin !== parentOrigin) return;
		const envelope = EnvelopeSchema.safeParse(event.data);
		if (!envelope.success || envelope.data.version !== 1) return;
		hostMessageHandlers.get(envelope.data.type)?.(event.data);
	};
	const onPopState = () => {
		reportLocation();
	};
	const onHashChange = () => {
		reportLocation();
	};
	window.history.pushState = (data, unused, url) => {
		const next = data && typeof data === "object" ? {
			...data,
			[ROOT_STATE_KEY]: false
		} : data;
		originalPushState(next, unused, url);
		reportLocation();
	};
	window.history.replaceState = (data, unused, url) => {
		const next = isAtHistoryRoot() ? {
			...data && typeof data === "object" ? data : {},
			[ROOT_STATE_KEY]: true
		} : data;
		originalReplaceState(next, unused, url);
		reportLocation();
	};
	window.addEventListener("message", onMessage);
	window.addEventListener("popstate", onPopState);
	window.addEventListener("hashchange", onHashChange);
	announce();
	return () => {
		window.removeEventListener("message", onMessage);
		window.removeEventListener("popstate", onPopState);
		window.removeEventListener("hashchange", onHashChange);
		window.history.pushState = originalPushState;
		window.history.replaceState = originalReplaceState;
	};
}
/** Collect static path patterns from a TanStack route tree (best-effort). */
function collectRoutePathsFromTree(routeTree) {
	const paths = /* @__PURE__ */ new Set();
	const walk = (node) => {
		if (!node || typeof node !== "object") return;
		const record = node;
		const full = typeof record.fullPath === "string" ? record.fullPath : typeof record.path === "string" ? record.path : null;
		if (full !== null && full !== "") paths.add(full.startsWith("/") ? full : `/${full}`);
		else if (full === "") paths.add("/");
		const children = record.children;
		if (Array.isArray(children)) for (const child of children) walk(child);
		else if (children && typeof children === "object") for (const child of Object.values(children)) walk(child);
	};
	walk(routeTree);
	return [...paths];
}
/**
* Mount once in `__root.tsx` so the Grok preview chrome can drive navigation
* (and later receive registered routes). Noops when the app is not embedded.
*/
function PreviewHostBridge() {
	const router = useRouter();
	(0, import_react.useEffect)(() => {
		return installPreviewHostBridge({
			navigate: (path) => {
				router.history.push(path);
			},
			getRoutePaths: () => collectRoutePathsFromTree(router.routeTree)
		});
	}, [router]);
	return null;
}
var STORAGE_KEY = "zuriel-locale";
var dictionaries = {
	es: {
		brand: "Templo Zuriel",
		tagline: "Cuya roca es solo Dios",
		denomination: "De las Asambleas de Dios",
		place: "San Miguelito, Panamá",
		nav: {
			home: "Inicio",
			about: "Nosotros",
			campuses: "Sedes",
			social: "Redes",
			join: "Participar",
			registry: "Registro",
			menu: "Menú",
			close: "Cerrar",
			visit: "Cómo llegar"
		},
		lang: {
			es: "ES",
			en: "EN",
			label: "Idioma"
		},
		home: {
			eyebrow: "Asambleas de Dios · Panamá",
			lead: "Somos un pueblo al servicio de la comunidad: una iglesia con las bases y el fundamento en nuestra Roca, Salvador y dador de vida, quien es Jesús.",
			join: "Quiero participar",
			years: "38 años",
			span: "1988 — 2026",
			anniversary: "Aniversario",
			verseRef: "Isaías 41:10",
			verse: "No temas, porque yo estoy contigo; no desmayes, porque yo soy tu Dios que te esfuerzo; siempre te ayudaré, siempre te sustentaré con la diestra de mi justicia.",
			factsTitle: "Una familia, dos casas",
			facts: [
				{
					k: "1988",
					t: "El comienzo",
					d: "El templo nace para adorar a Dios y servir a su barrio."
				},
				{
					k: "38",
					t: "Años en 2026",
					d: "Este año la familia celebró treinta y ocho años de fidelidad."
				},
				{
					k: "02",
					t: "Sedes",
					d: "Mano de Piedra y Templo Zuriel N.º 2, un mismo pueblo."
				}
			],
			mapTitle: "Dónde congregarnos",
			mapLead: "La sede de Mano de Piedra está en Calle Principal, Cerro Batea, San Miguelito. El mapa de abajo es esa casa.",
			mapFrame: "Mapa de Templo Zuriel en Cerro Batea, Mano de Piedra",
			openMaps: "Abrir en Google Maps",
			route: "Cómo llegar",
			secondTitle: "Templo Zuriel N.º 2",
			secondLead: "La segunda sede tiene su propia ficha en Google. Ábrela para la ruta exacta.",
			secondCta: "Ver Zuriel N.º 2",
			socialTitle: "Síguenos esta semana",
			socialLead: "Los cultos y avisos se publican en Facebook, Instagram y YouTube. Allí está el pulso de la casa.",
			socialCta: "Todos los perfiles"
		},
		about: {
			eyebrow: "Conócenos",
			title: "Un pueblo afirmado en la Roca",
			lead: "Templo Zuriel es una iglesia de las Asambleas de Dios en San Miguelito. No empezamos en una página: empezamos en una comunidad.",
			p1: "Desde 1988 esta familia se reúne para adorar, orar y acompañar a la gente de su alrededor. En 2026 cumplimos 38 años. El lema no ha cambiado: nuestra roca es solo Dios.",
			p2: "Somos un pueblo al servicio de la comunidad. El fundamento no es un edificio ni un calendario. Es Jesús, Salvador y dador de vida. Cada sede —Mano de Piedra y Zuriel N.º 2— comparte esa misma confesión.",
			p3: "Si es tu primera vez, no necesitas saber el orden del culto. Llega, siéntate, y deja que la casa te reciba. Los horarios de la semana se anuncian en nuestras redes, para que siempre veas la convocatoria real y no una fecha vieja.",
			points: [
				{
					t: "Adoración",
					d: "Nos reunimos para glorificar el nombre de Jesús con la Palabra, la oración y el canto."
				},
				{
					t: "Comunidad",
					d: "Queremos ser útiles en el barrio: una iglesia cercana, no un letrero lejano."
				},
				{
					t: "Esperanza",
					d: "Isaías 41:10 sigue siendo la palabra que nos sostiene: no temas, porque Él está contigo."
				}
			]
		},
		campuses: {
			eyebrow: "Sedes",
			title: "Dos casas, una roca",
			lead: "Elige la sede más cercana. La de Mano de Piedra tiene pin confirmado; la N.º 2 abre su ficha de Google.",
			manoName: "Templo Zuriel · Mano de Piedra",
			manoAddress: "Calle Principal, Cerro Batea",
			manoArea: "Mano de Piedra · San Miguelito, Panamá",
			manoNote: "El enlace oficial de Google ubica el templo en Calle Principal de Cerro Batea, en el sector de Mano de Piedra.",
			dosName: "Templo Zuriel N.º 2",
			dosAddress: "Segunda sede",
			dosArea: "Panamá",
			dosNote: "La ubicación exacta está en la ficha de Google de Templo Zuriel N.º 2. Ábrela para ruta y referencias.",
			frame: "Mapa",
			listing: "Ficha en Google"
		},
		social: {
			eyebrow: "Conecta",
			title: "Todos los perfiles",
			lead: "Un solo lugar para seguir cultos, avisos y la vida de la iglesia.",
			facebook: "Facebook",
			facebookD: "Cultos, avisos y la comunidad del templo.",
			instagram: "Instagram",
			instagramD: "La casa en imágenes: @templo_zuriel_panama.",
			youtube: "YouTube",
			youtubeD: "Transmisiones y mensajes en @templozuriel.",
			mano: "Mapa · Mano de Piedra",
			manoD: "Calle Principal, Cerro Batea, San Miguelito.",
			dos: "Mapa · Zuriel N.º 2",
			dosD: "Ficha de Google de la segunda sede.",
			open: "Abrir"
		},
		join: {
			eyebrow: "Participar",
			title: "Quédate cerca",
			lead: "Suscríbete para recibir avisos, o dinos cómo te gustaría servir. Queda guardado para el equipo de la iglesia.",
			newsTitle: "Avisos de la iglesia",
			newsLead: "Nombre y correo. Te escribimos cuando haya convocatoria.",
			volTitle: "Quiero servir",
			volLead: "Cuéntanos tu sede y el área donde puedes ayudar.",
			name: "Nombre",
			email: "Correo",
			phone: "Teléfono",
			phoneHint: "Opcional",
			campus: "Sede",
			area: "Área",
			note: "Nota",
			noteHint: "Horario, dones o una pregunta breve",
			sendNews: "Suscribirme",
			sendVol: "Enviar disponibilidad",
			sending: "Enviando…",
			newsOk: "Listo. Tu suscripción quedó guardada.",
			newsAlready: "Este correo ya estaba. Actualizamos tu nombre y tu sede.",
			volOk: "Gracias. El equipo ya puede ver tu disponibilidad.",
			invalid: "Revisa los campos e inténtalo de nuevo.",
			fail: "No se pudo guardar. Inténtalo otra vez en un momento.",
			campuses: {
				mano: "Mano de Piedra",
				dos: "Zuriel N.º 2",
				ambas: "Ambas sedes"
			},
			areas: {
				acogida: "Acogida",
				alabanza: "Alabanza",
				ninos: "Niños",
				jovenes: "Jóvenes",
				oracion: "Intercesión",
				medios: "Medios y transmisión",
				social: "Acción social",
				apoyo: "Apoyo general"
			}
		},
		registry: {
			eyebrow: "Oficina",
			title: "Registro de la iglesia",
			lead: "Suscripciones y voluntarios guardados en la base de datos. Es la lista de seguimiento del templo: no la compartas.",
			news: "Suscripciones",
			vols: "Voluntarios",
			emptyNews: "Todavía no hay suscripciones.",
			emptyVols: "Todavía no hay voluntarios.",
			loading: "Cargando el registro…",
			fail: "No se pudo leer el registro.",
			remove: "Retirar",
			confirm: "¿Retirar esta entrada?",
			yes: "Sí, retirar",
			no: "Cancelar",
			status: "Estado",
			statuses: {
				nuevo: "Nuevo",
				en_contacto: "En contacto",
				sirviendo: "Sirviendo"
			},
			count: "entradas"
		},
		footer: {
			verse: "Nuestra roca es solo Dios.",
			rights: "Templo Zuriel de las Asambleas de Dios"
		}
	},
	en: {
		brand: "Templo Zuriel",
		tagline: "Our rock is God alone",
		denomination: "Assemblies of God",
		place: "San Miguelito, Panama",
		nav: {
			home: "Home",
			about: "About",
			campuses: "Campuses",
			social: "Social",
			join: "Take part",
			registry: "Registry",
			menu: "Menu",
			close: "Close",
			visit: "Directions"
		},
		lang: {
			es: "ES",
			en: "EN",
			label: "Language"
		},
		home: {
			eyebrow: "Assemblies of God · Panama",
			lead: "We are a people serving the community: a church whose foundation is our Rock, Savior, and giver of life — Jesus.",
			join: "I want to take part",
			years: "38 years",
			span: "1988 — 2026",
			anniversary: "Anniversary",
			verseRef: "Isaiah 41:10",
			verse: "Do not fear, for I am with you; do not be dismayed, for I am your God. I will strengthen you and help you; I will uphold you with my righteous right hand.",
			factsTitle: "One family, two houses",
			facts: [
				{
					k: "1988",
					t: "The beginning",
					d: "The church was born to worship God and serve its neighborhood."
				},
				{
					k: "38",
					t: "Years in 2026",
					d: "This year the family marked thirty-eight years of faithfulness."
				},
				{
					k: "02",
					t: "Campuses",
					d: "Mano de Piedra and Templo Zuriel No. 2, one people."
				}
			],
			mapTitle: "Where we gather",
			mapLead: "The Mano de Piedra campus is on Calle Principal, Cerro Batea, San Miguelito. The map below is that house.",
			mapFrame: "Map of Templo Zuriel at Cerro Batea, Mano de Piedra",
			openMaps: "Open in Google Maps",
			route: "Directions",
			secondTitle: "Templo Zuriel No. 2",
			secondLead: "The second campus has its own Google listing. Open it for the exact route.",
			secondCta: "See Zuriel No. 2",
			socialTitle: "Follow us this week",
			socialLead: "Services and notices go out on Facebook, Instagram, and YouTube. That is the living pulse of the house.",
			socialCta: "All profiles"
		},
		about: {
			eyebrow: "About us",
			title: "A people set on the Rock",
			lead: "Templo Zuriel is an Assemblies of God church in San Miguelito. We did not begin on a webpage. We began in a neighborhood.",
			p1: "Since 1988 this family has gathered to worship, pray, and walk with the people around it. In 2026 we reached 38 years. The motto has not moved: our rock is God alone.",
			p2: "We are a people in service to the community. The foundation is not a building or a calendar. It is Jesus, Savior and giver of life. Each campus — Mano de Piedra and Zuriel No. 2 — shares that same confession.",
			p3: "If this is your first visit, you do not need to know the order of service. Come, sit, and let the house receive you. Weekly times are posted on our social profiles, so you always see the real invitation rather than an old date.",
			points: [
				{
					t: "Worship",
					d: "We gather to glorify the name of Jesus with the Word, prayer, and song."
				},
				{
					t: "Community",
					d: "We want to be useful in the neighborhood: a nearby church, not a distant sign."
				},
				{
					t: "Hope",
					d: "Isaiah 41:10 is still the word that holds us: do not fear, for He is with you."
				}
			]
		},
		campuses: {
			eyebrow: "Campuses",
			title: "Two houses, one rock",
			lead: "Choose the nearer campus. Mano de Piedra has a confirmed pin; No. 2 opens its Google listing.",
			manoName: "Templo Zuriel · Mano de Piedra",
			manoAddress: "Calle Principal, Cerro Batea",
			manoArea: "Mano de Piedra · San Miguelito, Panama",
			manoNote: "The official Google link places the church on Calle Principal in Cerro Batea, in the Mano de Piedra area.",
			dosName: "Templo Zuriel No. 2",
			dosAddress: "Second campus",
			dosArea: "Panama",
			dosNote: "The exact spot is on the Google listing for Templo Zuriel No. 2. Open it for directions and landmarks.",
			frame: "Map",
			listing: "Google listing"
		},
		social: {
			eyebrow: "Connect",
			title: "Every profile",
			lead: "One place to follow services, notices, and the life of the church.",
			facebook: "Facebook",
			facebookD: "Services, notices, and the church community.",
			instagram: "Instagram",
			instagramD: "The house in pictures: @templo_zuriel_panama.",
			youtube: "YouTube",
			youtubeD: "Livestreams and messages at @templozuriel.",
			mano: "Map · Mano de Piedra",
			manoD: "Calle Principal, Cerro Batea, San Miguelito.",
			dos: "Map · Zuriel No. 2",
			dosD: "Google listing for the second campus.",
			open: "Open"
		},
		join: {
			eyebrow: "Take part",
			title: "Stay close",
			lead: "Subscribe for notices, or tell us how you would like to serve. It is saved for the church team.",
			newsTitle: "Church notices",
			newsLead: "Name and email. We write when there is a gathering.",
			volTitle: "I want to serve",
			volLead: "Tell us your campus and where you can help.",
			name: "Name",
			email: "Email",
			phone: "Phone",
			phoneHint: "Optional",
			campus: "Campus",
			area: "Area",
			note: "Note",
			noteHint: "Schedule, gifts, or a short question",
			sendNews: "Subscribe",
			sendVol: "Send availability",
			sending: "Sending…",
			newsOk: "Done. Your subscription is saved.",
			newsAlready: "This email was already here. We updated your name and campus.",
			volOk: "Thank you. The team can now see your availability.",
			invalid: "Check the fields and try again.",
			fail: "We could not save that. Please try again in a moment.",
			campuses: {
				mano: "Mano de Piedra",
				dos: "Zuriel No. 2",
				ambas: "Both campuses"
			},
			areas: {
				acogida: "Welcome",
				alabanza: "Worship",
				ninos: "Children",
				jovenes: "Youth",
				oracion: "Prayer",
				medios: "Media and stream",
				social: "Community care",
				apoyo: "General support"
			}
		},
		registry: {
			eyebrow: "Office",
			title: "Church registry",
			lead: "Subscriptions and volunteers stored in the database. This is the church follow-up list — please do not share it.",
			news: "Subscriptions",
			vols: "Volunteers",
			emptyNews: "No subscriptions yet.",
			emptyVols: "No volunteers yet.",
			loading: "Loading the registry…",
			fail: "The registry could not be read.",
			remove: "Remove",
			confirm: "Remove this entry?",
			yes: "Yes, remove",
			no: "Cancel",
			status: "Status",
			statuses: {
				nuevo: "New",
				en_contacto: "In touch",
				sirviendo: "Serving"
			},
			count: "entries"
		},
		footer: {
			verse: "Our rock is God alone.",
			rights: "Templo Zuriel of the Assemblies of God"
		}
	}
};
var LocaleContext = (0, import_react.createContext)(null);
function LocaleProvider({ children }) {
	const [locale, setLocaleState] = (0, import_react.useState)("es");
	(0, import_react.useEffect)(() => {
		const saved = window.localStorage.getItem(STORAGE_KEY);
		if (saved === "en" || saved === "es") setLocaleState(saved);
	}, []);
	(0, import_react.useEffect)(() => {
		document.documentElement.lang = locale;
	}, [locale]);
	const setLocale = (next) => {
		setLocaleState(next);
		window.localStorage.setItem(STORAGE_KEY, next);
	};
	const value = (0, import_react.useMemo)(() => ({
		locale,
		setLocale,
		t: dictionaries[locale]
	}), [locale]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LocaleContext.Provider, {
		value,
		children
	});
}
function useLocale() {
	const ctx = (0, import_react.useContext)(LocaleContext);
	if (!ctx) throw new Error("useLocale outside provider");
	return ctx;
}
var links = [
	{
		to: "/",
		key: "home",
		exact: true
	},
	{
		to: "/nosotros",
		key: "about",
		exact: false
	},
	{
		to: "/sedes",
		key: "campuses",
		exact: false
	},
	{
		to: "/redes",
		key: "social",
		exact: false
	},
	{
		to: "/participa",
		key: "join",
		exact: false
	}
];
function Shell({ children }) {
	const { t, locale, setLocale } = useLocale();
	const [open, setOpen] = (0, import_react.useState)(false);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen bg-paper text-ink",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "sticky top-0 z-20 border-b border-line bg-paper/95",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto flex max-w-6xl items-center gap-4 px-5 py-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/",
							className: "flex min-w-0 items-center gap-3",
							onClick: () => setOpen(false),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: "/logo.jpg",
								alt: "",
								width: 508,
								height: 528,
								className: "h-11 w-11 shrink-0 object-contain"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "block truncate font-display text-lg leading-none tracking-tight",
									children: t.brand
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "mt-1 block truncate text-xs text-ink-soft",
									children: t.tagline
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
							className: "ml-auto hidden items-center gap-1 lg:flex",
							"aria-label": t.nav.menu,
							children: links.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: item.to,
								activeOptions: { exact: item.exact },
								className: "rounded-full px-3 py-2 text-sm text-ink-soft data-[status=active]:bg-paper-2 data-[status=active]:text-ink",
								children: t.nav[item.key]
							}, item.to))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LangSwitch, {
							locale,
							setLocale,
							label: t.lang.label
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "btn btn-line px-3 lg:hidden",
							"aria-expanded": open,
							onClick: () => setOpen((v) => !v),
							children: open ? t.nav.close : t.nav.menu
						})
					]
				}), open ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
					className: "border-t border-line px-5 py-3 lg:hidden",
					"aria-label": t.nav.menu,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "grid gap-1",
						children: links.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: item.to,
							activeOptions: { exact: item.exact },
							className: "block rounded-md px-3 py-3 text-ink data-[status=active]:bg-paper-2",
							onClick: () => setOpen(false),
							children: t.nav[item.key]
						}) }, item.to))
					})
				}) : null]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", { children }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", {
				className: "border-t border-line",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto grid max-w-6xl gap-8 px-5 py-12 sm:grid-cols-[1.4fr_1fr]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-display text-2xl tracking-tight",
							children: t.brand
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 max-w-sm text-ink-soft",
							children: t.footer.verse
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-6 text-sm text-ink-soft",
							children: [
								t.footer.rights,
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "mx-2",
									children: "·"
								}),
								t.place
							]
						})
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap content-start gap-x-5 gap-y-3 text-sm",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								className: "text-ink-soft hover:text-ink",
								href: places.socials.facebook,
								children: "Facebook"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								className: "text-ink-soft hover:text-ink",
								href: places.socials.instagram,
								children: "Instagram"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								className: "text-ink-soft hover:text-ink",
								href: places.socials.youtube,
								children: "YouTube"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/registro",
								className: "text-ink-soft hover:text-ink",
								children: t.nav.registry
							})
						]
					})]
				})
			})
		]
	});
}
function LangSwitch({ locale, setLocale, label }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "ml-auto flex rounded-full border border-line p-1 lg:ml-2",
		role: "group",
		"aria-label": label,
		children: ["es", "en"].map((code) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			type: "button",
			"aria-pressed": locale === code,
			className: "min-h-11 min-w-11 rounded-full px-2 text-xs font-medium tracking-wide " + (locale === code ? "bg-dove-deep text-paper" : "text-ink-soft"),
			onClick: () => setLocale(code),
			children: code.toUpperCase()
		}, code))
	});
}
function PageIntro({ eyebrow, title, lead }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
		className: "mx-auto max-w-6xl px-5 pt-14 pb-8",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs font-medium tracking-widest text-dove uppercase",
				children: eyebrow
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "mt-3 max-w-3xl text-4xl leading-tight sm:text-5xl",
				children: title
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-4 max-w-2xl text-lg text-ink-soft",
				children: lead
			})
		]
	});
}
var styles_default = "/assets/styles-D9N6dZJ9.css";
var Route$6 = createRootRoute({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1"
			},
			{ title: "Templo Zuriel" },
			{
				name: "description",
				content: "Templo Zuriel de las Asambleas de Dios. Cuya roca es solo Dios. San Miguelito, Panamá."
			},
			{
				name: "theme-color",
				content: "#f4efe6"
			}
		],
		links: [
			{
				rel: "icon",
				type: "image/svg+xml",
				href: "/favicon.svg"
			},
			{
				rel: "stylesheet",
				href: styles_default
			},
			{
				rel: "manifest",
				href: "/__grok/manifest.webmanifest"
			},
			{
				rel: "apple-touch-icon",
				href: "/__grok/icon-180.png"
			},
			{
				rel: "preconnect",
				href: "https://fonts.googleapis.com"
			},
			{
				rel: "preconnect",
				href: "https://fonts.gstatic.com",
				crossOrigin: "anonymous"
			},
			{
				rel: "stylesheet",
				href: "https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600&family=Outfit:wght@400;500;600&display=swap"
			}
		]
	}),
	component: () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("html", {
		lang: "es",
		suppressHydrationWarning: true,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("head", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeadContent, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("body", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PreviewHostBridge, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuthProvider, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LocaleProvider, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {}) }) }) }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scripts, {})
		] })]
	})
});
var $$splitComponentImporter$5 = () => import("./routes-Bn-WQGdp.mjs");
var Route$5 = createFileRoute("/")({ component: lazyRouteComponent($$splitComponentImporter$5, "component") });
var $$splitComponentImporter$4 = () => import("./nosotros-BGWsxeeG.mjs");
var Route$4 = createFileRoute("/nosotros")({ component: lazyRouteComponent($$splitComponentImporter$4, "component") });
var $$splitComponentImporter$3 = () => import("./participa-tYvxriTc.mjs");
var Route$3 = createFileRoute("/participa")({ component: lazyRouteComponent($$splitComponentImporter$3, "component") });
var $$splitComponentImporter$2 = () => import("./redes-CuHhCJsu.mjs");
var Route$2 = createFileRoute("/redes")({ component: lazyRouteComponent($$splitComponentImporter$2, "component") });
var $$splitComponentImporter$1 = () => import("./registro-DVHNa4bE.mjs");
var Route$1 = createFileRoute("/registro")({ component: lazyRouteComponent($$splitComponentImporter$1, "component") });
var $$splitComponentImporter = () => import("./sedes-ClkxQ5dv.mjs");
var Route = createFileRoute("/sedes")({ component: lazyRouteComponent($$splitComponentImporter, "component") });
var rootRouteChildren = {
	IndexRoute: Route$5.update({
		id: "/",
		path: "/",
		getParentRoute: () => Route$6
	}),
	NosotrosRoute: Route$4.update({
		id: "/nosotros",
		path: "/nosotros",
		getParentRoute: () => Route$6
	}),
	ParticipaRoute: Route$3.update({
		id: "/participa",
		path: "/participa",
		getParentRoute: () => Route$6
	}),
	RedesRoute: Route$2.update({
		id: "/redes",
		path: "/redes",
		getParentRoute: () => Route$6
	}),
	RegistroRoute: Route$1.update({
		id: "/registro",
		path: "/registro",
		getParentRoute: () => Route$6
	}),
	SedesRoute: Route.update({
		id: "/sedes",
		path: "/sedes",
		getParentRoute: () => Route$6
	})
};
var routeTree = Route$6._addFileChildren(rootRouteChildren)._addFileTypes();
var router_exports = /* @__PURE__ */ __exportAll({ getRouter: () => getRouter });
function getRouter() {
	return createRouter({
		routeTree,
		rewrite: previewPathRewrite(),
		defaultErrorComponent: AppErrorComponent
	});
}
export { PageIntro as n, useLocale as r, router_exports as t };
