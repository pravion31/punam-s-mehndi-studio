import { n as BRAND } from "./site-BX_WjRIM.mjs";
import { c as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Button } from "./button-BDJ1JF8b.mjs";
import { t as Reveal } from "./Reveal-DKz_Xypj.mjs";
import { t as PageHero } from "./PageHero-cEMbefvS.mjs";
import { t as SectionHeading } from "./SectionHeading-BBxxU0sz.mjs";
import { n as cta_editorial_emerald_default, t as Counter } from "./cta-editorial-emerald-BwzKdVNC.mjs";
import { t as m4_default } from "./m4-D7hbspMq.mjs";
import { t as page_hero_slate_blue_default } from "./page-hero-slate-blue-Bv3IgWzd.mjs";
import { h as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { c as Palette, h as Heart, i as Sparkles } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/about-Dn28K9R9.js
var import_jsx_runtime = require_jsx_runtime();
var PHILOSOPHY = [
	{
		icon: Sparkles,
		title: "Tradition",
		desc: "Classic Indian motifs — paisleys, florals, mandalas and jaali work — applied the traditional way, with respect for the craft that has been part of our celebrations for generations."
	},
	{
		icon: Palette,
		title: "Creativity",
		desc: "Every celebration is different, so no two designs are copied. Patterns are composed freshly around your outfit, your jewellery and the mood of your event."
	},
	{
		icon: Heart,
		title: "Personalization",
		desc: "Names, initials, wedding motifs or a small detail that means something only to you — the little personal touches are what make a design truly yours."
	}
];
var SPECIALTIES = [
	"Bridal Mehndi",
	"Arabic Mehndi",
	"Traditional Mehndi",
	"Minimal Mehndi",
	"Engagement Mehndi",
	"Baby Shower Designs",
	"Festival Mehndi",
	"Custom Designs"
];
function About() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHero, {
			eyebrow: "About",
			title: "The Artist Behind the Art",
			subtitle: "Creating elegant mehndi designs inspired by tradition, creativity and beautiful celebrations.",
			image: page_hero_slate_blue_default,
			imageAlt: "Royal bridal mehndi art by Punam Mehandi Art's"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "motif-bg section-y bg-background",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "container-luxe grid items-center gap-12 lg:grid-cols-2 lg:gap-20",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "zoom-media overflow-hidden rounded-lg border border-accent/25",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: m4_default,
						alt: "Traditional mehndi design by Punam Mehandi Art's",
						loading: "lazy",
						className: "aspect-[4/5] w-full object-cover"
					})
				}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeading, {
					align: "left",
					eyebrow: "My Story",
					title: "A Passion Turned Into Beautiful Art"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-6 space-y-5 text-sm leading-relaxed text-muted-foreground md:text-base",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [BRAND, " began the way most beautiful things do — with a cone of henna, a family function and a lot of curiosity. What started as designs for cousins and neighbours slowly grew into something Punam practises every day, with the patience that fine mehndi work demands."] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Based in Kanehri Saraf, Akola, Punam works closely with brides, mothers-to-be and families across the city and nearby areas. Each booking begins with a simple conversation about your occasion, your outfit and the kind of patterns you love, so the design feels made for you rather than picked from a book." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Whether it is a full bridal set that takes hours of detailing or a quick, elegant Arabic design for a festival evening, the intention stays the same — clean lines, thoughtful composition and a comfortable, unhurried experience on your special day." })
					]
				})] })]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "section-y bg-ivory",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "container-luxe",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeading, {
					eyebrow: "Philosophy",
					title: "Tradition. Creativity. Personal Touch.",
					subtitle: "Three things shape every design that leaves these hands."
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-14 grid gap-5 md:grid-cols-3",
					children: PHILOSOPHY.map((p, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
						delay: i * 120,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
							className: "card-luxe h-full p-7",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "inline-flex size-12 items-center justify-center rounded-md border border-accent/40 text-accent",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(p.icon, { className: "size-5" })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "mt-5 font-display text-2xl text-primary",
									children: p.title
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "gold-rule my-4 w-14" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm leading-relaxed text-muted-foreground",
									children: p.desc
								})
							]
						})
					}, p.title))
				})]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "section-y bg-cream",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "container-luxe",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeading, {
					eyebrow: "Specialities",
					title: "Styles I Work With",
					subtitle: "A range of styles for weddings, ceremonies and everyday celebrations."
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-12 flex flex-wrap justify-center gap-3",
					children: SPECIALTIES.map((s, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
						delay: i % 4 * 80,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "inline-flex items-center rounded-md border border-accent/35 bg-card px-5 py-3 text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-primary shadow-[var(--shadow-soft)]",
							children: s
						})
					}, s))
				})]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "section-y bg-background",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "container-luxe",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeading, {
					eyebrow: "Experience",
					title: "A Few Numbers"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-12 grid grid-cols-2 gap-4 lg:grid-cols-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Counter, {
							value: 100,
							label: "Happy Clients"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Counter, {
							value: 15,
							label: "Bridal Bookings"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Counter, {
							value: 80,
							label: "Events Covered"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Counter, {
							value: 8,
							label: "Design Styles"
						})
					]
				})]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "relative isolate overflow-hidden py-24 md:py-32 mb-10 sm:mb-16 md:mb-20",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "absolute inset-0 -z-20 overflow-hidden bg-black",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: cta_editorial_emerald_default,
						alt: "Punam Mehandi Art's candlelit emerald celebration mehndi",
						loading: "lazy",
						className: "hero-kenburns size-full object-cover object-[75%_center] md:object-center"
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 -z-10 bg-gradient-to-b from-neutral-950/75 via-neutral-950/45 to-neutral-950/80" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "container-luxe text-center",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, {
						className: "mx-auto max-w-2xl",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "eyebrow eyebrow-center text-[#E8BE78]",
								children: "Let's Talk"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "mt-5 text-3xl leading-tight text-ivory drop-shadow-[0_4px_18px_rgba(0,0,0,0.85)] sm:text-4xl md:text-5xl [font-family:'Playfair_Display',var(--font-display),serif]",
								children: "Let's Create Your Mehndi Story"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								asChild: true,
								variant: "onDark",
								size: "luxeLg",
								className: "mt-9",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/contact",
									children: "Book Your Appointment"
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
export { About as component };
