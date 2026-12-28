import { c as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Reveal } from "./Reveal-DKz_Xypj.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/PageHero-cEMbefvS.js
var import_jsx_runtime = require_jsx_runtime();
function PageHero({ eyebrow, title, subtitle, image, imageAlt, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "relative isolate flex min-h-[48vh] sm:min-h-[54vh] md:min-h-[64vh] items-end overflow-hidden pt-24 pb-10 sm:pt-28 sm:pb-14 md:pt-36 md:pb-20",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: image,
				alt: imageAlt,
				className: "absolute inset-0 -z-20 size-full object-cover object-[center_30%] md:object-center brightness-105"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 -z-10 bg-gradient-to-t from-neutral-950/85 via-neutral-950/50 to-neutral-950/35" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "container-luxe",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, {
					className: "max-w-3xl",
					children: [
						eyebrow ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "eyebrow",
							children: eyebrow
						}) : null,
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "mt-3 sm:mt-4 text-3xl leading-[1.12] text-ivory sm:text-5xl md:text-6xl lg:text-7xl",
							children: title
						}),
						subtitle ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 sm:mt-5 max-w-xl text-xs sm:text-sm leading-relaxed text-ivory/80 md:text-base",
							children: subtitle
						}) : null,
						children ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-6 sm:mt-8 flex flex-wrap gap-2.5 sm:gap-3",
							children
						}) : null
					]
				})
			})
		]
	});
}
//#endregion
export { PageHero as t };
