import { n as PageIntro, r as useLocale } from "./router-CC0l9U_I.mjs";
import { b as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
// node_modules/.nitro/vite/services/ssr/assets/nosotros-BGWsxeeG.js
var import_jsx_runtime = require_jsx_runtime();
function About() {
	const { t } = useLocale();
	const a = t.about;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: "pb-20",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageIntro, {
			eyebrow: a.eyebrow,
			title: a.title,
			lead: a.lead
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto grid max-w-6xl gap-12 px-5 lg:grid-cols-[1.1fr_0.9fr]",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-5 text-lg text-ink-soft",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: a.p1 }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: a.p2 }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: a.p3 })
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "grid content-start gap-px overflow-hidden rounded-xl bg-line",
				children: a.points.map((point) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "bg-paper-2 p-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-2xl",
						children: point.t
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-ink-soft",
						children: point.d
					})]
				}, point.t))
			})]
		})]
	});
}
export { About as component };
