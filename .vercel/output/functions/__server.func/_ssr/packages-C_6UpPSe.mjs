import { l as waLink } from "./site-BX_WjRIM.mjs";
import { c as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Button } from "./button-BDJ1JF8b.mjs";
import { t as Reveal } from "./Reveal-DKz_Xypj.mjs";
import { t as PageHero } from "./PageHero-cEMbefvS.mjs";
import { h as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { u as MessageCircle } from "../_libs/lucide-react.mjs";
import { r as hero_editorial_sage_default, t as PACKAGES } from "./hero-editorial-sage-yaLfXYJJ.mjs";
import { t as PackageCard } from "./PackageCard-CatphIL9.mjs";
import { t as hero_editorial_teal_default } from "./hero-editorial-teal-TRqO6ekA.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/packages-C_6UpPSe.js
var import_jsx_runtime = require_jsx_runtime();
function Packages() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHero, {
			eyebrow: "Packages",
			title: "Packages Designed Around Your Celebration",
			subtitle: "Choose a starting package or contact us for a personalized quote.",
			image: hero_editorial_sage_default,
			imageAlt: "Bridal mehndi package design by Punam Mehandi Art's"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "motif-bg section-y bg-background",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "container-luxe",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid gap-6 md:grid-cols-2 lg:grid-cols-3",
					children: PACKAGES.map((p, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
						delay: i % 3 * 110,
						className: "h-full",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PackageCard, { pkg: p })
					}, p.name))
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, {
					className: "mt-14 rounded-lg border border-accent/30 bg-secondary/60 p-7 text-center md:p-9",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-[0.62rem] font-semibold uppercase tracking-[0.24em] text-accent",
						children: "Pricing note"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mx-auto mt-4 max-w-3xl text-sm leading-relaxed text-muted-foreground",
						children: "Prices shown are starting prices. Final pricing depends on design complexity, coverage, number of people, event location and customization requirements."
					})]
				})]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "relative isolate overflow-hidden section-y mb-10 sm:mb-16 md:mb-20",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "absolute inset-0 -z-20 overflow-hidden bg-neutral-950",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: hero_editorial_teal_default,
						alt: "Punam Mehandi Art's slate teal bridal mehndi",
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
								children: "Not sure which one?"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "mt-5 text-3xl leading-tight text-ivory sm:text-4xl md:text-5xl",
								children: "Get a Quote Made for Your Event"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-4 text-sm text-ivory/80",
								children: "Share your occasion, date and guest count and we'll suggest the right package."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-9 flex flex-wrap justify-center gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									asChild: true,
									variant: "onDark",
									size: "luxeLg",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
										to: "/contact",
										children: "Request Booking"
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									asChild: true,
									variant: "whatsapp",
									size: "luxeLg",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
										href: waLink("Hello Punam Mehandi Art's, I would like a quote for a mehndi package."),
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
export { Packages as component };
