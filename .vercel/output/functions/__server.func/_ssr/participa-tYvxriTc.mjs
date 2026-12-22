import { o as __toESM } from "../_runtime.mjs";
import { Kt as require_react, b as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as PageIntro, r as useLocale } from "./router-CC0l9U_I.mjs";
import { n as campuses, t as areas } from "./places-CiIqlH9U.mjs";
import { a as subscribeToNews, t as joinAsVolunteer } from "./registry.functions-DYzr5Mvz.mjs";
// node_modules/.nitro/vite/services/ssr/assets/participa-tYvxriTc.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Join() {
	const { t } = useLocale();
	const j = t.join;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: "pb-20",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageIntro, {
			eyebrow: j.eyebrow,
			title: j.title,
			lead: j.lead
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto grid max-w-6xl gap-6 px-5 lg:grid-cols-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(NewsForm, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VolunteerForm, {})]
		})]
	});
}
function NewsForm() {
	const { t, locale } = useLocale();
	const j = t.join;
	const [name, setName] = (0, import_react.useState)("");
	const [email, setEmail] = (0, import_react.useState)("");
	const [campus, setCampus] = (0, import_react.useState)("mano");
	const [pending, setPending] = (0, import_react.useState)(false);
	const [message, setMessage] = (0, import_react.useState)("");
	async function onSubmit(event) {
		event.preventDefault();
		setPending(true);
		setMessage("");
		try {
			const result = await subscribeToNews({ data: {
				name,
				email,
				campus,
				locale
			} });
			setMessage(result.already ? j.newsAlready : j.newsOk);
			if (!result.already) {
				setName("");
				setEmail("");
			}
		} catch (error) {
			setMessage(error instanceof Error && error.message === "invalid" ? j.invalid : j.fail);
		} finally {
			setPending(false);
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
		onSubmit,
		className: "rounded-xl border border-line bg-paper-2 p-6 sm:p-8",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "text-2xl",
				children: j.newsTitle
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-ink-soft",
				children: j.newsLead
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-6 grid gap-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "field",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: j.name }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							value: name,
							onChange: (e) => setName(e.target.value),
							required: true,
							minLength: 2,
							maxLength: 80,
							autoComplete: "name"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "field",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: j.email }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							value: email,
							onChange: (e) => setEmail(e.target.value),
							required: true,
							type: "email",
							maxLength: 160,
							autoComplete: "email"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CampusField, {
						value: campus,
						onChange: setCampus
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				className: "btn btn-primary mt-6",
				type: "submit",
				disabled: pending,
				children: pending ? j.sending : j.sendNews
			}),
			message ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-4 text-sm text-dove-deep",
				children: message
			}) : null
		]
	});
}
function VolunteerForm() {
	const { t } = useLocale();
	const j = t.join;
	const [name, setName] = (0, import_react.useState)("");
	const [email, setEmail] = (0, import_react.useState)("");
	const [phone, setPhone] = (0, import_react.useState)("");
	const [campus, setCampus] = (0, import_react.useState)("mano");
	const [area, setArea] = (0, import_react.useState)("acogida");
	const [note, setNote] = (0, import_react.useState)("");
	const [pending, setPending] = (0, import_react.useState)(false);
	const [message, setMessage] = (0, import_react.useState)("");
	async function onSubmit(event) {
		event.preventDefault();
		setPending(true);
		setMessage("");
		try {
			await joinAsVolunteer({ data: {
				name,
				email,
				phone,
				campus,
				area,
				note
			} });
			setMessage(j.volOk);
			setName("");
			setEmail("");
			setPhone("");
			setNote("");
		} catch (error) {
			setMessage(error instanceof Error && error.message === "invalid" ? j.invalid : j.fail);
		} finally {
			setPending(false);
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
		onSubmit,
		className: "rounded-xl border border-line p-6 sm:p-8",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "text-2xl",
				children: j.volTitle
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-ink-soft",
				children: j.volLead
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-6 grid gap-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "field",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: j.name }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							value: name,
							onChange: (e) => setName(e.target.value),
							required: true,
							minLength: 2,
							maxLength: 80,
							autoComplete: "name"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "field",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: j.email }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							value: email,
							onChange: (e) => setEmail(e.target.value),
							required: true,
							type: "email",
							maxLength: 160,
							autoComplete: "email"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "field",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
							j.phone,
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "font-normal",
								children: ["· ", j.phoneHint]
							})
						] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							value: phone,
							onChange: (e) => setPhone(e.target.value),
							maxLength: 30,
							autoComplete: "tel",
							inputMode: "tel"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CampusField, {
						value: campus,
						onChange: setCampus
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "field",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: j.area }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
							value: area,
							onChange: (e) => setArea(e.target.value),
							children: areas.map((key) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: key,
								children: j.areas[key]
							}, key))
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "field",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: j.note }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
							value: note,
							onChange: (e) => setNote(e.target.value),
							maxLength: 500,
							placeholder: j.noteHint
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				className: "btn btn-primary mt-6",
				type: "submit",
				disabled: pending,
				children: pending ? j.sending : j.sendVol
			}),
			message ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-4 text-sm text-dove-deep",
				children: message
			}) : null
		]
	});
}
function CampusField({ value, onChange }) {
	const { t } = useLocale();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
		className: "field",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t.join.campus }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
			value,
			onChange: (e) => onChange(e.target.value),
			children: campuses.map((key) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
				value: key,
				children: t.join.campuses[key]
			}, key))
		})]
	});
}
export { Join as component };
