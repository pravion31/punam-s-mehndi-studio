import { r as __toESM } from "../_runtime.mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
import { c as require_jsx_runtime, l as require_react } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Reveal } from "./Reveal-DKz_Xypj.mjs";
import { t as m4_default } from "./m4-D7hbspMq.mjs";
import { b as ChevronRight, t as X, x as ChevronLeft } from "../_libs/lucide-react.mjs";
import { a as m7_default, i as m6_default, n as m3_default, r as m5_default, t as m1_default } from "./m7-Bpv8ZI6a.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/hero-editorial-emerald-hhf4UjaI.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var m8_default = "/assets/m8-C1npoKPd.png";
var m9_default = "/assets/m9-TqgZTIho.png";
var m10_default = "/assets/m10-BlapP2JP.png";
var m11_default = "/assets/m11-Cd8zp8TJ.png";
var m12_default = "/assets/m12-DWvsScqs.png";
var feet_1_default = "/assets/feet-1-BDm23VQk.jpg";
var GALLERY_CATEGORIES = [
	"All",
	"Bridal",
	"Arabic",
	"Engagement",
	"Baby Shower",
	"Traditional",
	"Minimal",
	"Festival",
	"Feet Mehndi"
];
var GALLERY = [
	{
		id: "g1",
		src: m1_default,
		alt: "Royal bridal mehndi design by Punam Mehandi Art's",
		title: "Royal Bridal Signature",
		category: "Bridal",
		type: "Full Bridal Coverage",
		aspect: "tall",
		tag: "Featured Bridal"
	},
	{
		id: "g2",
		src: m8_default,
		alt: "Intricate bridal palms and forearms by Punam Mehandi Art's",
		title: "Heritage Bridal Palms",
		category: "Bridal",
		type: "Full Hand Bridal",
		aspect: "standard",
		tag: "Top Pick"
	},
	{
		id: "g3",
		src: m3_default,
		alt: "Graceful engagement ceremony mehndi design",
		title: "Engagement Grace & Ring Glow",
		category: "Engagement",
		type: "Engagement Special",
		aspect: "square"
	},
	{
		id: "g4",
		src: m4_default,
		alt: "Heritage traditional paisley and floral mehndi pattern",
		title: "Heritage Paisley Work",
		category: "Traditional",
		type: "Traditional Indian",
		aspect: "tall",
		tag: "Traditional"
	},
	{
		id: "g5",
		src: m9_default,
		alt: "Special festive and ceremonial mehndi design",
		title: "Sangeet Celebrations",
		category: "Festival",
		type: "Festive Special",
		aspect: "wide"
	},
	{
		id: "g6",
		src: m5_default,
		alt: "Delicate baby shower and festive celebration mehndi",
		title: "Motherhood & Celebration Bliss",
		category: "Baby Shower",
		type: "Baby Shower Special",
		aspect: "tall",
		tag: "Special"
	},
	{
		id: "g7",
		src: m6_default,
		alt: "Arabic flowing pattern with bold strokes and floral curves",
		title: "Modern Arabic Flow",
		category: "Arabic",
		type: "Arabic Style",
		aspect: "square"
	},
	{
		id: "g8",
		src: m10_default,
		alt: "Elaborate intricate mandala design by Punam Mehandi Art's",
		title: "Indo-Arabic Mandala Bloom",
		category: "Arabic",
		type: "Indo-Arabic",
		aspect: "tall"
	},
	{
		id: "g9",
		src: m7_default,
		alt: "Festive celebration mehndi for Teej, Karwa Chauth and Diwali",
		title: "Festive Splendour",
		category: "Festival",
		type: "Festive Mehndi",
		aspect: "standard"
	},
	{
		id: "g10",
		src: m11_default,
		alt: "Ring ceremony delicate engagement mehndi design",
		title: "Ring Ceremony Promise",
		category: "Engagement",
		type: "Engagement Design",
		aspect: "tall",
		tag: "Trending"
	},
	{
		id: "g11",
		src: m12_default,
		alt: "Delicate minimal and fine line celebration mehndi",
		title: "Delicate Fine Line Chic",
		category: "Minimal",
		type: "Minimal Design",
		aspect: "square"
	},
	{
		id: "g12",
		src: feet_1_default,
		alt: "Bridal mehndi design on bride's feet with gold accents",
		title: "Bridal Feet Artistry",
		category: "Feet Mehndi",
		type: "Bridal Feet",
		aspect: "tall"
	}
];
function GalleryGrid({ items = GALLERY, categories = GALLERY_CATEGORIES, showFilters = true }) {
	const [active, setActive] = (0, import_react.useState)("All");
	const [index, setIndex] = (0, import_react.useState)(null);
	const filtered = (0, import_react.useMemo)(() => active === "All" ? items : items.filter((i) => i.category === active), [items, active]);
	const close = (0, import_react.useCallback)(() => setIndex(null), []);
	const next = (0, import_react.useCallback)(() => setIndex((i) => i === null ? i : (i + 1) % filtered.length), [filtered.length]);
	const prev = (0, import_react.useCallback)(() => setIndex((i) => i === null ? i : (i - 1 + filtered.length) % filtered.length), [filtered.length]);
	(0, import_react.useEffect)(() => {
		if (index === null) return;
		const onKey = (e) => {
			if (e.key === "Escape") close();
			if (e.key === "ArrowRight") next();
			if (e.key === "ArrowLeft") prev();
		};
		window.addEventListener("keydown", onKey);
		document.body.style.overflow = "hidden";
		return () => {
			window.removeEventListener("keydown", onKey);
			document.body.style.overflow = "";
		};
	}, [
		index,
		close,
		next,
		prev
	]);
	const current = index === null ? null : filtered[index];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		showFilters ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
			className: "mb-10 flex flex-wrap justify-center gap-2 md:mb-14 md:gap-3",
			children: categories.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: () => {
					setActive(c);
					setIndex(null);
				},
				className: cn("rounded-md border px-4 py-2 text-[0.68rem] font-semibold uppercase tracking-[0.16em] transition-all duration-500 [transition-timing-function:var(--ease-luxe)]", active === c ? "border-primary bg-primary text-primary-foreground" : "border-accent/35 bg-transparent text-foreground/70 hover:border-accent hover:text-primary"),
				children: c
			}, c))
		}) : null,
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "grid grid-cols-2 gap-4 sm:gap-5 md:grid-cols-3 lg:grid-cols-4",
			children: filtered.map((item, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
				delay: i % 4 * 80,
				className: "h-full",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => setIndex(i),
					className: "card-luxe zoom-media group relative flex h-full w-full flex-col overflow-hidden rounded-2xl border border-accent/25 bg-card p-2.5 sm:p-3 text-left transition-all duration-500 hover:-translate-y-1 hover:border-accent hover:shadow-[var(--shadow-lift)]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-cream/60",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: item.src,
								alt: item.alt,
								loading: "lazy",
								className: "size-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-106"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "pointer-events-none absolute inset-0 bg-gradient-to-t from-wine-deep/60 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "absolute top-2.5 left-2.5 z-10 flex items-center gap-1",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "rounded-full border border-accent/40 bg-wine-deep/85 px-2.5 py-0.5 text-[0.52rem] font-bold uppercase tracking-[0.16em] text-[#F3C87A] backdrop-blur-md shadow-xs",
									children: item.tag || item.category
								})
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-1 flex-col justify-between gap-1 px-1 pt-3 pb-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[0.6rem] font-semibold uppercase tracking-[0.18em] text-accent",
								children: item.category
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "truncate font-display text-base font-semibold text-primary",
								children: item.title
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-[0.62rem] font-medium text-muted-foreground/80",
							children: item.type
						})]
					})]
				})
			}, item.id))
		}),
		current ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			role: "dialog",
			"aria-modal": "true",
			"aria-label": current.title,
			className: "fixed inset-0 z-[70] flex items-center justify-center bg-wine-deep/95 p-4 backdrop-blur-sm",
			onClick: close,
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					"aria-label": "Close",
					onClick: close,
					className: "absolute top-4 right-4 inline-flex size-11 items-center justify-center rounded-md border border-accent/40 text-ivory transition-colors hover:bg-accent hover:text-accent-foreground",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-5" })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					"aria-label": "Previous design",
					onClick: (e) => {
						e.stopPropagation();
						prev();
					},
					className: "absolute left-2 inline-flex size-11 items-center justify-center rounded-md border border-accent/40 text-ivory transition-colors hover:bg-accent hover:text-accent-foreground md:left-6",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, { className: "size-5" })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					"aria-label": "Next design",
					onClick: (e) => {
						e.stopPropagation();
						next();
					},
					className: "absolute right-2 inline-flex size-11 items-center justify-center rounded-md border border-accent/40 text-ivory transition-colors hover:bg-accent hover:text-accent-foreground md:right-6",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "size-5" })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figure", {
					className: "max-h-[86vh] w-full max-w-3xl overflow-hidden text-center",
					onClick: (e) => e.stopPropagation(),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: current.src,
						alt: current.alt,
						className: "mx-auto max-h-[68vh] w-auto max-w-full rounded-md object-contain"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figcaption", {
						className: "mt-5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[0.62rem] font-semibold uppercase tracking-[0.26em] text-accent",
								children: current.category
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 font-display text-2xl text-ivory",
								children: current.title
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-sm text-ivory/60",
								children: current.type
							})
						]
					})]
				})
			]
		}) : null
	] });
}
var hero_editorial_emerald_default = "/assets/hero-editorial-emerald-BMNO8bso.jpg";
//#endregion
export { GalleryGrid as n, hero_editorial_emerald_default as r, GALLERY as t };
