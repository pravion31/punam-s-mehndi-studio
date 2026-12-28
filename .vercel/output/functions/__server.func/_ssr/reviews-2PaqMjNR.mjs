import { c as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Button } from "./button-BDJ1JF8b.mjs";
import { t as Reveal } from "./Reveal-DKz_Xypj.mjs";
import { t as PageHero } from "./PageHero-cEMbefvS.mjs";
import { t as SectionHeading } from "./SectionHeading-BBxxU0sz.mjs";
import { t as page_hero_slate_blue_default } from "./page-hero-slate-blue-Bv3IgWzd.mjs";
import { h as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { o as Quote } from "../_libs/lucide-react.mjs";
import { n as TESTIMONIALS, r as hero_editorial_sage_default } from "./hero-editorial-sage-yaLfXYJJ.mjs";
import { t as Stars } from "./TestimonialSlider-Dfickzl-.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/reviews-2PaqMjNR.js
var import_jsx_runtime = require_jsx_runtime();
function Reviews() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHero, {
			eyebrow: "Reviews",
			title: "Beautiful Designs. Beautiful Memories.",
			subtitle: "Kind words from clients who trusted Punam Mehandi Art's for their special moments.",
			image: page_hero_slate_blue_default,
			imageAlt: "Happy clients showing intricate mehndi designs by Punam Mehandi Art's"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "motif-bg section-y bg-background",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "container-luxe",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeading, {
					eyebrow: "Testimonials",
					title: "Words From Happy Clients",
					subtitle: "Every review below comes from a celebration we were lucky to be part of."
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3",
					children: TESTIMONIALS.map((t, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
						delay: i % 3 * 110,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
							className: "card-luxe relative flex h-full flex-col p-7",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Quote, { className: "absolute top-6 right-6 size-9 text-accent/15" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stars, {}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "mt-5 flex-1 text-sm leading-relaxed text-foreground/80",
									children: [
										"“",
										t.quote,
										"”"
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "gold-rule my-5 w-14" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm font-semibold text-primary",
										children: t.name
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "rounded-md border border-accent/40 px-2.5 py-1 text-[0.58rem] font-bold uppercase tracking-[0.16em] text-accent",
										children: t.occasion
									})]
								})
							]
						})
					}, t.name))
				})]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "relative isolate overflow-hidden section-y mb-10 sm:mb-16 md:mb-20",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "absolute inset-0 -z-20 overflow-hidden bg-neutral-950",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: hero_editorial_sage_default,
						alt: "Punam Mehandi Art's sage organza bridal mehndi",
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
								children: "Your turn"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "mt-5 text-3xl leading-tight text-ivory sm:text-4xl md:text-5xl",
								children: "Ready for Your Mehndi Moment?"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								asChild: true,
								variant: "onDark",
								size: "luxeLg",
								className: "mt-9",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/contact",
									children: "Book Your Date"
								})
							})
						]
					})
				})
			]
		})
	] });
}
//#endregion
export { Reviews as component };
