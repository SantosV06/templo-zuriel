import { n as PageIntro, r as useLocale } from "./router-CC0l9U_I.mjs";
import { r as places } from "./places-CiIqlH9U.mjs";
import { b as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
// node_modules/.nitro/vite/services/ssr/assets/sedes-ClkxQ5dv.js
var import_jsx_runtime = require_jsx_runtime();
function Campuses() {
	const { t } = useLocale();
	const c = t.campuses;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: "pb-20",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageIntro, {
			eyebrow: c.eyebrow,
			title: c.title,
			lead: c.lead
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto grid max-w-6xl gap-8 px-5",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "grid gap-6 overflow-hidden rounded-xl border border-line lg:grid-cols-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "p-6 sm:p-8",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-3xl",
							children: c.manoName
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 font-medium",
							children: c.manoAddress
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-ink-soft",
							children: c.manoArea
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-4 text-ink-soft",
							children: c.manoNote
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 text-sm text-ink-soft tabular-nums",
							children: places.mano.plusCode
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-6 flex flex-wrap gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								className: "btn btn-primary",
								href: places.mano.maps,
								children: t.home.openMaps
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								className: "btn btn-line",
								href: places.mano.directions,
								children: t.home.route
							})]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("iframe", {
					title: t.home.mapFrame,
					src: places.mano.embed,
					className: "h-80 w-full bg-foam lg:h-full lg:min-h-80",
					loading: "lazy",
					referrerPolicy: "no-referrer-when-downgrade"
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "grid gap-6 overflow-hidden rounded-xl border border-line lg:grid-cols-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "p-6 sm:p-8",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-3xl",
							children: c.dosName
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 font-medium",
							children: c.dosAddress
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-ink-soft",
							children: c.dosArea
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-4 text-ink-soft",
							children: c.dosNote
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-6 flex flex-wrap gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								className: "btn btn-primary",
								href: places.dos.listing,
								children: c.listing
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								className: "btn btn-line",
								href: places.dos.maps,
								children: t.home.openMaps
							})]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("iframe", {
					title: c.dosName,
					src: places.dos.embed,
					className: "h-80 w-full bg-foam lg:h-full lg:min-h-80",
					loading: "lazy",
					referrerPolicy: "no-referrer-when-downgrade"
				})]
			})]
		})]
	});
}
export { Campuses as component };
