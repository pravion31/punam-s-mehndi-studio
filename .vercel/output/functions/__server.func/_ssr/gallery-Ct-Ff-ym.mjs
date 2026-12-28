import { l as waLink } from "./site-BX_WjRIM.mjs";
import { c as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Button } from "./button-BDJ1JF8b.mjs";
import { t as Reveal } from "./Reveal-DKz_Xypj.mjs";
import { t as PageHero } from "./PageHero-cEMbefvS.mjs";
import { h as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { u as MessageCircle } from "../_libs/lucide-react.mjs";
import { t as cta_editorial_olive_default } from "./cta-editorial-olive-ChJuBGIR.mjs";
import { n as GalleryGrid, r as hero_editorial_emerald_default } from "./hero-editorial-emerald-hhf4UjaI.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/gallery-Ct-Ff-ym.js
var import_jsx_runtime = require_jsx_runtime();
function Gallery() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHero, {
			eyebrow: "Gallery",
			title: "Every Design Tells a Story",
			subtitle: "Explore our collection of bridal, Arabic, traditional and celebration mehndi designs.",
			image: hero_editorial_emerald_default,
			imageAlt: "Detailed royal bridal mehndi design by Punam Mehandi Art's"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "motif-bg section-y bg-background",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "container-luxe",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GalleryGrid, {})
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "relative isolate overflow-hidden section-y mb-10 sm:mb-16 md:mb-20",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "absolute inset-0 -z-20 overflow-hidden bg-neutral-950",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: cta_editorial_olive_default,
						alt: "Punam Mehandi Art's olive silk bridal mehndi",
						loading: "lazy",
						className: "hero-kenburns size-full object-cover object-center"
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 -z-10 bg-gradient-to-b from-neutral-950/75 via-neutral-950/50 to-neutral-950/85" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "container-luxe text-center",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, {
						className: "mx-auto max-w-2xl",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "eyebrow eyebrow-center",
								children: "Loved a design?"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "mt-5 text-3xl leading-tight text-ivory sm:text-4xl md:text-5xl",
								children: "Book a Similar Design"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-4 text-sm text-ivory/80",
								children: "Share the design you liked and we'll create your own version of it."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-9 flex flex-wrap justify-center gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									asChild: true,
									variant: "onDark",
									size: "luxeLg",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
										to: "/contact",
										children: "Book a Similar Design"
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									asChild: true,
									variant: "whatsapp",
									size: "luxeLg",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
										href: waLink("Hello Punam Mehandi Art's, I liked a design in your gallery and would like to enquire about booking."),
										target: "_blank",
										rel: "noreferrer",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "size-4" }), "Chat on WhatsApp"]
									})
								})]
							})
						]
					})
				})
			]
		})
	] });
}
//#endregion
export { Gallery as component };
