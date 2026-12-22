import { n as PageIntro, r as useLocale } from "./router-CC0l9U_I.mjs";
import { r as places } from "./places-CiIqlH9U.mjs";
import { b as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
// node_modules/.nitro/vite/services/ssr/assets/redes-CuHhCJsu.js
var import_jsx_runtime = require_jsx_runtime();
function Social() {
	const { t } = useLocale();
	const s = t.social;
	const items = [
		{
			href: places.socials.facebook,
			title: s.facebook,
			detail: s.facebookD
		},
		{
			href: places.socials.instagram,
			title: s.instagram,
			detail: s.instagramD
		},
		{
			href: places.socials.youtube,
			title: s.youtube,
			detail: s.youtubeD
		},
		{
			href: places.mano.maps,
			title: s.mano,
			detail: s.manoD
		},
		{
			href: places.dos.listing,
			title: s.dos,
			detail: s.dosD
		}
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: "pb-20",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageIntro, {
			eyebrow: s.eyebrow,
			title: s.title,
			lead: s.lead
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
			className: "mx-auto grid max-w-6xl gap-4 px-5",
			children: items.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
				href: item.href,
				className: "flex flex-col gap-4 rounded-xl border border-line bg-paper p-5 transition-colors hover:bg-paper-2 sm:flex-row sm:items-center sm:justify-between sm:p-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "block font-display text-2xl",
					children: item.title
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "mt-1 block text-ink-soft",
					children: item.detail
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "btn btn-primary shrink-0",
					children: s.open
				})]
			}) }, item.href))
		})]
	});
}
export { Social as component };
