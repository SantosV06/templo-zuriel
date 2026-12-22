import { o as __toESM } from "../_runtime.mjs";
import { Kt as require_react, b as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as PageIntro, r as useLocale } from "./router-CC0l9U_I.mjs";
import { i as statuses } from "./places-CiIqlH9U.mjs";
import { i as setVolunteerStatus, n as listRegistry, r as removeRegistryRow } from "./registry.functions-DYzr5Mvz.mjs";
// node_modules/.nitro/vite/services/ssr/assets/registro-DVHNa4bE.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Registry() {
	const { t } = useLocale();
	const r = t.registry;
	const [news, setNews] = (0, import_react.useState)([]);
	const [vols, setVols] = (0, import_react.useState)([]);
	const [state, setState] = (0, import_react.useState)("loading");
	const [pendingId, setPendingId] = (0, import_react.useState)(null);
	async function load() {
		setState("loading");
		try {
			const data = await listRegistry();
			setNews(data.subscriptions);
			setVols(data.volunteers);
			setState("ready");
		} catch {
			setState("error");
		}
	}
	(0, import_react.useEffect)(() => {
		load();
	}, []);
	async function changeStatus(id, status) {
		setVols((rows) => rows.map((row) => row.id === id ? {
			...row,
			status
		} : row));
		try {
			await setVolunteerStatus({ data: {
				id,
				status
			} });
		} catch {
			load();
		}
	}
	async function remove(kind, id) {
		try {
			await removeRegistryRow({ data: {
				kind,
				id
			} });
			if (kind === "subscription") setNews((rows) => rows.filter((row) => row.id !== id));
			else setVols((rows) => rows.filter((row) => row.id !== id));
			setPendingId(null);
		} catch {
			setState("error");
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: "pb-20",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageIntro, {
			eyebrow: r.eyebrow,
			title: r.title,
			lead: r.lead
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto grid max-w-6xl gap-10 px-5",
			children: [
				state === "loading" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-ink-soft",
					children: r.loading
				}) : null,
				state === "error" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-dove-deep",
					children: r.fail
				}) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
					className: "text-2xl",
					children: [
						r.news,
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-base text-ink-soft tabular-nums",
							children: [
								news.length,
								" ",
								r.count
							]
						})
					]
				}), state === "ready" && news.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 text-ink-soft",
					children: r.emptyNews
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-4 grid gap-3",
					children: news.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "rounded-xl border border-line p-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-baseline justify-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-medium",
									children: row.name
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm text-ink-soft tabular-nums",
									children: formatWhen(row.createdAt)
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 break-all text-ink-soft",
								children: row.email
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-sm",
								children: t.join.campuses[row.campus] ?? row.campus
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ConfirmRemove, {
								id: `s-${row.id}`,
								pendingId,
								setPendingId,
								onRemove: () => remove("subscription", row.id)
							})
						]
					}, row.id))
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
					className: "text-2xl",
					children: [
						r.vols,
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-base text-ink-soft tabular-nums",
							children: [
								vols.length,
								" ",
								r.count
							]
						})
					]
				}), state === "ready" && vols.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 text-ink-soft",
					children: r.emptyVols
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-4 grid gap-3",
					children: vols.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "rounded-xl border border-line p-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-baseline justify-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-medium",
									children: row.name
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm text-ink-soft tabular-nums",
									children: formatWhen(row.createdAt)
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 break-all text-ink-soft",
								children: row.email
							}),
							row.phone ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm text-ink-soft",
								children: row.phone
							}) : null,
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-1 text-sm",
								children: [
									t.join.campuses[row.campus] ?? row.campus,
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "mx-2 text-line",
										children: "/"
									}),
									t.join.areas[row.area] ?? row.area
								]
							}),
							row.note ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-sm",
								children: row.note
							}) : null,
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "field mt-4 max-w-xs",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: r.status }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
									value: row.status,
									onChange: (event) => void changeStatus(row.id, event.target.value),
									children: statuses.map((status) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: status,
										children: r.statuses[status]
									}, status))
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ConfirmRemove, {
								id: `v-${row.id}`,
								pendingId,
								setPendingId,
								onRemove: () => remove("volunteer", row.id)
							})
						]
					}, row.id))
				})] })
			]
		})]
	});
}
function ConfirmRemove({ id, pendingId, setPendingId, onRemove }) {
	const { t } = useLocale();
	const open = pendingId === id;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mt-4 flex flex-wrap items-center gap-2",
		children: [open ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm",
			children: t.registry.confirm
		}) : null, open ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			type: "button",
			className: "btn btn-primary",
			onClick: onRemove,
			children: t.registry.yes
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			type: "button",
			className: "btn btn-line",
			onClick: () => setPendingId(null),
			children: t.registry.no
		})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			type: "button",
			className: "btn btn-line",
			onClick: () => setPendingId(id),
			children: t.registry.remove
		})]
	});
}
function formatWhen(value) {
	const date = new Date(value);
	if (Number.isNaN(date.getTime())) return value.slice(0, 16);
	return new Intl.DateTimeFormat("es-PA", {
		dateStyle: "medium",
		timeStyle: "short"
	}).format(date);
}
export { Registry as component };
