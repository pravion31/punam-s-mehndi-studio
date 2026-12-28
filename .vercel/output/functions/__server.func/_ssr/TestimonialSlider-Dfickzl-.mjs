import { r as __toESM } from "../_runtime.mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
import { c as require_jsx_runtime, l as require_react } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { o as Quote, r as Star } from "../_libs/lucide-react.mjs";
import { n as TESTIMONIALS } from "./hero-editorial-sage-yaLfXYJJ.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/TestimonialSlider-Dfickzl-.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Stars({ tone = "gold" }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex gap-1",
		"aria-label": "5 out of 5 stars",
		children: Array.from({ length: 5 }).map((_, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Star, { className: cn("size-4 fill-current", tone === "gold" ? "text-accent" : "text-accent") }, i))
	});
}
function TestimonialSlider() {
	const items = TESTIMONIALS.slice(0, 5);
	const [i, setI] = (0, import_react.useState)(0);
	const [paused, setPaused] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		if (paused) return;
		const id = setInterval(() => setI((v) => (v + 1) % items.length), 5200);
		return () => clearInterval(id);
	}, [paused, items.length]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-3xl",
		onMouseEnter: () => setPaused(true),
		onMouseLeave: () => setPaused(false),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative overflow-hidden rounded-lg border border-accent/25 bg-card px-6 py-10 shadow-[var(--shadow-soft)] md:px-12 md:py-14",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Quote, { className: "absolute top-6 right-6 size-12 text-accent/15" }), items.map((t, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				"aria-hidden": idx !== i,
				className: cn("transition-all duration-700 [transition-timing-function:var(--ease-luxe)]", idx === i ? "relative opacity-100 translate-y-0" : "pointer-events-none absolute inset-x-6 top-10 opacity-0 translate-y-3 md:inset-x-12"),
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stars, {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-5 font-display text-xl leading-relaxed text-primary md:text-2xl",
						children: [
							"“",
							t.quote,
							"”"
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "gold-rule my-6 w-16" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm font-semibold tracking-wide text-foreground",
						children: t.name
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-accent",
						children: t.occasion
					})
				]
			}, t.name))]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-7 flex justify-center gap-2",
			children: items.map((t, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				"aria-label": `Show review ${idx + 1}`,
				onClick: () => setI(idx),
				className: cn("h-1.5 rounded-full transition-all duration-500", idx === i ? "w-8 bg-accent" : "w-2.5 bg-primary/20 hover:bg-primary/40")
			}, t.name))
		})]
	});
}
//#endregion
export { TestimonialSlider as n, Stars as t };
