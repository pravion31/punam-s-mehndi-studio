import { t as cn } from "./utils-C_uf36nf.mjs";
import { c as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Button } from "./button-BDJ1JF8b.mjs";
import { h as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { C as Check } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/PackageCard-CatphIL9.js
var import_jsx_runtime = require_jsx_runtime();
function PackageCard({ pkg }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: cn("card-luxe relative flex h-full flex-col p-6 md:p-8", pkg.popular && "border-accent bg-wine-deep text-ivory"),
		children: [
			pkg.popular ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "absolute -top-3 left-6 rounded-md bg-accent px-3 py-1 text-[0.6rem] font-bold uppercase tracking-[0.2em] text-accent-foreground",
				children: "Most Popular"
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
				className: cn("font-display text-2xl md:text-3xl", pkg.popular ? "text-ivory" : "text-primary"),
				children: pkg.name
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: cn("mt-4 text-[0.62rem] font-semibold uppercase tracking-[0.24em]", pkg.popular ? "text-accent" : "text-muted-foreground"),
				children: "Starting From"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: cn("mt-1 font-display text-4xl md:text-5xl", pkg.popular ? "text-accent" : "text-primary"),
				children: pkg.price
			}),
			pkg.note ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: cn("mt-1 text-xs", pkg.popular ? "text-ivory/55" : "text-muted-foreground"),
				children: pkg.note
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: cn("gold-rule my-6", pkg.popular && "opacity-70") }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "flex-1 space-y-3",
				children: pkg.features.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "flex gap-3 text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "mt-0.5 size-4 shrink-0 text-accent" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: pkg.popular ? "text-ivory/80" : "text-foreground/80",
						children: f
					})]
				}, f))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				asChild: true,
				variant: pkg.popular ? "gold" : "outlineLuxe",
				size: "luxe",
				className: "mt-8 w-full",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/contact",
					children: pkg.cta
				})
			})
		]
	});
}
//#endregion
export { PackageCard as t };
