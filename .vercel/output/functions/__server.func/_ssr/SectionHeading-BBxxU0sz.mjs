import { t as cn } from "./utils-C_uf36nf.mjs";
import { c as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Reveal } from "./Reveal-DKz_Xypj.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/SectionHeading-BBxxU0sz.js
var import_jsx_runtime = require_jsx_runtime();
function SectionHeading({ eyebrow, title, subtitle, align = "center", tone = "dark", className }) {
	const light = tone === "light";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, {
		className: cn("max-w-2xl", align === "center" ? "mx-auto text-center" : "text-left", className),
		children: [
			eyebrow ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: cn("eyebrow", align === "center" && "eyebrow-center"),
				children: eyebrow
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: cn("mt-4 text-3xl leading-[1.12] sm:text-4xl md:text-5xl", light ? "text-ivory" : "text-primary"),
				children: title
			}),
			subtitle ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: cn("mt-4 text-sm leading-relaxed sm:text-base", light ? "text-ivory/75" : "text-muted-foreground"),
				children: subtitle
			}) : null
		]
	});
}
//#endregion
export { SectionHeading as t };
