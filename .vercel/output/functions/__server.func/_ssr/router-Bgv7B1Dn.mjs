import { r as __toESM } from "../_runtime.mjs";
import { a as NAV_LINKS, c as WHATSAPP_URL, i as INSTAGRAM_URL, n as BRAND, o as PHONE_DISPLAY, r as FACEBOOK_URL, s as PHONE_TEL, t as ADDRESS } from "./site-BX_WjRIM.mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
import { c as require_jsx_runtime, l as require_react } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Button } from "./button-BDJ1JF8b.mjs";
import { c as HeadContent, d as Outlet, f as lazyRouteComponent, g as useRouter, h as Link, m as createRootRouteWithContext, p as createFileRoute, s as Scripts, u as createRouter } from "../_libs/@tanstack/react-router+[...].mjs";
import { _ as Facebook, d as Menu, f as MapPin, p as Instagram, s as Phone, t as X, u as MessageCircle, w as CalendarHeart } from "../_libs/lucide-react.mjs";
import { t as QueryClientProvider } from "../_libs/tanstack__react-query.mjs";
import { t as QueryClient } from "../_libs/tanstack__query-core.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/router-Bgv7B1Dn.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var styles_default = "/assets/styles-C-07MBQM.css";
function reportLovableError(error, context = {}) {
	if (typeof window === "undefined") return;
	window.__lovableEvents?.captureException?.(error, {
		source: "react_error_boundary",
		route: window.location.pathname,
		...context
	}, {
		mechanism: "react_error_boundary",
		handled: false,
		severity: "error"
	});
	const message = error instanceof Response ? `Response ${error.status}${error.url ? ` at ${error.url}` : ""}` : error instanceof Error ? error.message : String(error);
	const stack = error instanceof Error ? error.stack : void 0;
	window.__lovableReportRuntimeError?.({
		message,
		...stack !== void 0 && { stack },
		filename: window.location.pathname
	});
}
function Navbar() {
	const [scrolled, setScrolled] = (0, import_react.useState)(false);
	const [open, setOpen] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		const onScroll = () => setScrolled(window.scrollY > 24);
		onScroll();
		window.addEventListener("scroll", onScroll, { passive: true });
		return () => window.removeEventListener("scroll", onScroll);
	}, []);
	(0, import_react.useEffect)(() => {
		document.body.style.overflow = open ? "hidden" : "";
		return () => {
			document.body.style.overflow = "";
		};
	}, [open]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
		className: cn("fixed inset-x-0 top-0 z-50 transition-all duration-500 [transition-timing-function:var(--ease-luxe)]", scrolled || open ? "border-b border-accent/20 bg-cream/95 backdrop-blur-xl shadow-[0_10px_40px_-30px_oklch(0.312_0.093_5.6/0.6)]" : "border-b border-transparent bg-transparent"),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "container-luxe flex h-16 items-center justify-between gap-3 md:h-20 md:gap-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/",
					className: "group flex min-w-0 flex-col leading-none",
					onClick: () => setOpen(false),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: cn("truncate font-display text-base tracking-tight transition-colors sm:text-lg md:text-2xl", scrolled || open ? "text-primary" : "text-ivory"),
						children: BRAND
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "mt-1 text-[0.52rem] font-semibold uppercase tracking-[0.24em] text-accent sm:text-[0.55rem] sm:tracking-[0.32em]",
						children: "Mehndi Artist · Akola"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
					className: "hidden items-center gap-7 lg:flex",
					children: NAV_LINKS.map((l) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: l.to,
						className: cn("relative text-[0.78rem] font-medium uppercase tracking-[0.16em] transition-colors after:absolute after:-bottom-1.5 after:left-0 after:h-px after:w-0 after:bg-accent after:transition-all after:duration-500 hover:after:w-full", scrolled || open ? "text-foreground/75 hover:text-primary" : "text-ivory/80 hover:text-ivory"),
						activeProps: { className: scrolled || open ? "text-primary after:w-full" : "text-accent after:w-full" },
						activeOptions: { exact: l.to === "/" },
						children: l.label
					}, l.to))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						asChild: true,
						variant: scrolled || open ? "luxe" : "onDark",
						size: "luxe",
						className: "hidden sm:inline-flex",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/contact",
							children: "Book Now"
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						"aria-label": open ? "Close menu" : "Open menu",
						"aria-expanded": open,
						onClick: () => setOpen((v) => !v),
						className: cn("inline-flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-md border transition-colors lg:hidden", scrolled || open ? "border-accent/40 text-primary hover:bg-secondary" : "border-ivory/35 bg-transparent text-ivory hover:border-ivory hover:text-ivory"),
						children: open ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu, { className: "size-5" })
					})]
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: cn("overflow-hidden border-t border-accent/15 bg-cream/95 backdrop-blur-xl transition-[max-height,opacity] duration-500 [transition-timing-function:var(--ease-luxe)] lg:hidden", open ? "max-h-[32rem] opacity-100" : "max-h-0 opacity-0"),
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
				className: "container-luxe flex flex-col py-4",
				children: [NAV_LINKS.map((l) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: l.to,
					onClick: () => setOpen(false),
					className: "border-b border-border/60 py-3.5 text-sm uppercase tracking-[0.18em] text-foreground/80 transition-colors hover:text-primary",
					activeProps: { className: "text-primary" },
					activeOptions: { exact: l.to === "/" },
					children: l.label
				}, l.to)), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					asChild: true,
					variant: "luxe",
					size: "luxe",
					className: "mt-5 w-full",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/contact",
						onClick: () => setOpen(false),
						children: "Book Now"
					})
				})]
			})
		})]
	});
}
var SERVICES = [
	"Bridal Mehndi",
	"Arabic Mehndi",
	"Engagement Mehndi",
	"Baby Shower Mehndi",
	"Festival Mehndi",
	"Event Mehndi"
];
function Footer() {
	const year = (/* @__PURE__ */ new Date()).getFullYear();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", {
		className: "border-t border-accent/25 bg-wine-deep text-ivory/80",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "container-luxe grid gap-10 py-14 md:grid-cols-2 md:py-20 lg:grid-cols-4 lg:gap-8",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "lg:pr-8",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-display text-2xl text-ivory",
							children: BRAND
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "gold-rule my-4 w-24" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm leading-relaxed text-ivory/65",
							children: "Elegant mehndi designs created with tradition, creativity and a personal touch for weddings and beautiful celebrations."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-6 flex gap-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: INSTAGRAM_URL,
									target: "_blank",
									rel: "noreferrer",
									"aria-label": "Instagram",
									className: "inline-flex size-10 items-center justify-center rounded-md border border-accent/30 text-accent transition-colors hover:bg-accent hover:text-accent-foreground",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Instagram, { className: "size-4" })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: FACEBOOK_URL,
									target: "_blank",
									rel: "noreferrer",
									"aria-label": "Facebook",
									className: "inline-flex size-10 items-center justify-center rounded-md border border-accent/30 text-accent transition-colors hover:bg-accent hover:text-accent-foreground",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Facebook, { className: "size-4" })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: WHATSAPP_URL,
									target: "_blank",
									rel: "noreferrer",
									"aria-label": "WhatsApp",
									className: "inline-flex size-10 items-center justify-center rounded-md border border-accent/30 text-accent transition-colors hover:bg-accent hover:text-accent-foreground",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "size-4" })
								})
							]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "text-xs font-semibold uppercase tracking-[0.24em] text-accent",
					children: "Explore"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-5 space-y-2.5 text-sm",
					children: NAV_LINKS.map((l) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: l.to,
						className: "text-ivory/65 transition-colors hover:text-accent",
						children: l.label
					}) }, l.to))
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "text-xs font-semibold uppercase tracking-[0.24em] text-accent",
					children: "Services"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-5 space-y-2.5 text-sm",
					children: SERVICES.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/services",
						className: "text-ivory/65 transition-colors hover:text-accent",
						children: s
					}) }, s))
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "text-xs font-semibold uppercase tracking-[0.24em] text-accent",
					children: "Contact"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
					className: "mt-5 space-y-4 text-sm",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "flex gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { className: "mt-0.5 size-4 shrink-0 text-accent" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: PHONE_TEL,
								className: "text-ivory/65 transition-colors hover:text-accent",
								children: PHONE_DISPLAY
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "flex gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "mt-0.5 size-4 shrink-0 text-accent" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-ivory/65",
								children: ADDRESS
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "flex gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "mt-0.5 size-4 shrink-0 text-accent" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: WHATSAPP_URL,
								target: "_blank",
								rel: "noreferrer",
								className: "text-ivory/65 transition-colors hover:text-accent",
								children: "Chat on WhatsApp"
							})]
						})
					]
				})] })
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "border-t border-ivory/10",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "container-luxe flex flex-col items-center justify-between gap-2 py-6 pb-20 md:pb-6 text-center text-xs text-ivory/50 sm:flex-row sm:text-left",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
					"© ",
					year,
					" ",
					BRAND,
					". All Rights Reserved."
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Designed for beautiful celebrations." })]
			})
		})]
	});
}
function FloatingActions() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
		href: WHATSAPP_URL,
		target: "_blank",
		rel: "noreferrer",
		"aria-label": "Chat on WhatsApp",
		className: "fixed right-4 bottom-[5.75rem] z-40 inline-flex size-13 items-center justify-center rounded-full bg-[oklch(0.62_0.17_150)] text-ivory shadow-[var(--shadow-lift)] transition-transform duration-500 [transition-timing-function:var(--ease-luxe)] hover:scale-105 md:bottom-6 md:size-14",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "size-6" })
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 border-t border-accent/25 bg-cream/95 backdrop-blur-xl md:hidden",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
				href: PHONE_TEL,
				className: "flex flex-col items-center gap-1 py-2.5 text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-primary",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { className: "size-4" }), "Call"]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
				href: WHATSAPP_URL,
				target: "_blank",
				rel: "noreferrer",
				className: "flex flex-col items-center gap-1 border-x border-accent/20 py-2.5 text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-primary",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "size-4" }), "WhatsApp"]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
				to: "/contact",
				className: "flex flex-col items-center gap-1 bg-primary py-2.5 text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-primary-foreground",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarHeart, { className: "size-4" }), "Book Now"]
			})
		]
	})] });
}
function NotFoundComponent() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "eyebrow eyebrow-center justify-center",
					children: "Page not found"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "mt-4 font-display text-6xl text-primary",
					children: "404"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 text-sm text-muted-foreground",
					children: "The page you're looking for doesn't exist or has been moved."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-8",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/",
						className: "inline-flex h-12 items-center justify-center rounded-md bg-primary px-7 text-xs font-medium uppercase tracking-[0.12em] text-primary-foreground transition-colors hover:bg-wine-deep",
						children: "Go home"
					})
				})
			]
		})
	});
}
function ErrorComponent({ error, reset }) {
	console.error(error);
	const router = useRouter();
	(0, import_react.useEffect)(() => {
		reportLovableError(error, { boundary: "tanstack_root_error_component" });
	}, [error]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "font-display text-3xl text-primary",
					children: "This page didn't load"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "Something went wrong on our end. You can try refreshing or head back home."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-6 flex flex-wrap justify-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: () => {
							router.invalidate();
							reset();
						},
						className: "inline-flex h-12 items-center justify-center rounded-md bg-primary px-7 text-xs font-medium uppercase tracking-[0.12em] text-primary-foreground transition-colors hover:bg-wine-deep",
						children: "Try again"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "/",
						className: "inline-flex h-12 items-center justify-center rounded-md border border-primary/40 px-7 text-xs font-medium uppercase tracking-[0.12em] text-primary transition-colors hover:bg-secondary",
						children: "Go home"
					})]
				})
			]
		})
	});
}
var Route$7 = createRootRouteWithContext()({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1"
			},
			{ title: "Punam Mehandi Art's | Professional Mehndi Artist in Akola" },
			{
				name: "description",
				content: "Punam Mehandi Art's — professional mehndi artist in Akola for bridal, engagement, baby shower, Arabic and festival mehndi designs."
			},
			{
				name: "author",
				content: "Punam Mehandi Art's"
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				name: "twitter:card",
				content: "summary_large_image"
			},
			{
				name: "theme-color",
				content: "#4A1728"
			}
		],
		links: [
			{
				rel: "stylesheet",
				href: styles_default
			},
			{
				rel: "icon",
				href: "/favicon.ico",
				type: "image/x-icon"
			},
			{
				rel: "preconnect",
				href: "https://fonts.googleapis.com"
			},
			{
				rel: "preconnect",
				href: "https://fonts.gstatic.com",
				crossOrigin: "anonymous"
			},
			{
				rel: "stylesheet",
				href: "https://fonts.googleapis.com/css2?family=Cinzel:wght@400;600;700;800&family=Cinzel+Decorative:wght@700;900&family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;1,400;1,600;1,700&family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400&family=Great+Vibes&family=Manrope:wght@300;400;500;600;700&display=swap"
			}
		]
	}),
	shellComponent: RootShell,
	component: RootComponent,
	notFoundComponent: NotFoundComponent,
	errorComponent: ErrorComponent
});
function RootShell({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("html", {
		lang: "en",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("head", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeadContent, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("body", { children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scripts, {})] })]
	});
}
function RootComponent() {
	const { queryClient } = Route$7.useRouteContext();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QueryClientProvider, {
		client: queryClient,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex min-h-screen flex-col overflow-x-hidden",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Navbar, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
					className: "flex-1",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Footer, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "h-14 bg-wine-deep md:hidden",
					"aria-hidden": "true"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FloatingActions, {})
			]
		})
	});
}
var $$splitComponentImporter$6 = () => import("./routes-BJtO222L.mjs");
var Route$6 = createFileRoute("/")({
	head: () => ({ meta: [
		{ title: "Punam Mehandi Art's | Professional Mehndi Artist in Akola" },
		{
			name: "description",
			content: "Bridal, engagement, baby shower, Arabic and festival mehndi by Punam Mehandi Art's in Akola. Book your date on WhatsApp — bridal from ₹4,000."
		},
		{
			property: "og:title",
			content: "Punam Mehandi Art's | Professional Mehndi Artist in Akola"
		},
		{
			property: "og:description",
			content: "Elegant bridal and celebration mehndi designs in Akola, Maharashtra. View the gallery and book your date."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$6, "component")
});
var $$splitComponentImporter$5 = () => import("./about-Dn28K9R9.mjs");
var Route$5 = createFileRoute("/about")({
	head: () => ({ meta: [
		{ title: "About Punam Mehandi Art's" },
		{
			name: "description",
			content: "Meet Punam — a mehndi artist in Akola creating personalized bridal, engagement, baby shower and festival mehndi designs with tradition and detail."
		},
		{
			property: "og:title",
			content: "About Punam Mehandi Art's"
		},
		{
			property: "og:description",
			content: "The story, philosophy and specialities behind Punam Mehandi Art's in Akola, Maharashtra."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$5, "component")
});
var $$splitComponentImporter$4 = () => import("./contact-D6r69KBB.mjs");
var Route$4 = createFileRoute("/contact")({
	head: () => ({ meta: [
		{ title: "Book Your Session & Contact Us | Punam Mehandi Art's" },
		{
			name: "description",
			content: "Reserve your wedding or event date with Punam Mehandi Art's in Kanehri Saraf, Akola. Studio appointments and doorstep home visits available."
		},
		{
			property: "og:title",
			content: "Book Your Session & Contact Us | Punam Mehandi Art's"
		},
		{
			property: "og:description",
			content: "Reserve your bridal, Arabic, engagement, or baby shower mehndi session in Akola. Direct WhatsApp booking and quick enquiries."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$4, "component")
});
var $$splitComponentImporter$3 = () => import("./gallery-Ct-Ff-ym.mjs");
var Route$3 = createFileRoute("/gallery")({
	head: () => ({ meta: [
		{ title: "Mehndi Gallery | Punam Mehandi Art's" },
		{
			name: "description",
			content: "Browse bridal, Arabic, traditional, minimal, engagement, baby shower and festival mehndi designs by Punam Mehandi Art's in Akola."
		},
		{
			property: "og:title",
			content: "Mehndi Gallery | Punam Mehandi Art's"
		},
		{
			property: "og:description",
			content: "A collection of bridal, Arabic, traditional and celebration mehndi designs."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$3, "component")
});
var $$splitComponentImporter$2 = () => import("./packages-C_6UpPSe.mjs");
var Route$2 = createFileRoute("/packages")({
	head: () => ({ meta: [
		{ title: "Mehndi Packages | Punam Mehandi Art's" },
		{
			name: "description",
			content: "Mehndi packages in Akola — Arabic from ₹400, engagement and baby shower from ₹2,000, bridal from ₹4,000, plus custom group and event quotes."
		},
		{
			property: "og:title",
			content: "Mehndi Packages | Punam Mehandi Art's"
		},
		{
			property: "og:description",
			content: "Starting prices for bridal, engagement, baby shower, Arabic and group mehndi."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$2, "component")
});
var $$splitComponentImporter$1 = () => import("./reviews-2PaqMjNR.mjs");
var Route$1 = createFileRoute("/reviews")({
	head: () => ({ meta: [
		{ title: "Client Reviews | Punam Mehandi Art's" },
		{
			name: "description",
			content: "Kind words from brides, mothers-to-be and families who chose Punam Mehandi Art's in Akola for their bridal, engagement and festival mehndi."
		},
		{
			property: "og:title",
			content: "Client Reviews | Punam Mehandi Art's"
		},
		{
			property: "og:description",
			content: "Beautiful designs, beautiful memories — reviews from happy clients."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$1, "component")
});
var $$splitComponentImporter = () => import("./services-ByALDUns.mjs");
var Route = createFileRoute("/services")({
	head: () => ({ meta: [
		{ title: "Mehndi Services | Punam Mehandi Art's" },
		{
			name: "description",
			content: "Bridal mehndi from ₹4,000, Arabic from ₹400, engagement and baby shower from ₹2,000, plus festival, haldi, birthday and group mehndi in Akola."
		},
		{
			property: "og:title",
			content: "Mehndi Services | Punam Mehandi Art's"
		},
		{
			property: "og:description",
			content: "Explore our services and find the perfect mehndi style for your celebration."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
var rootRouteChildren = {
	IndexRoute: Route$6.update({
		id: "/",
		path: "/",
		getParentRoute: () => Route$7
	}),
	AboutRoute: Route$5.update({
		id: "/about",
		path: "/about",
		getParentRoute: () => Route$7
	}),
	ContactRoute: Route$4.update({
		id: "/contact",
		path: "/contact",
		getParentRoute: () => Route$7
	}),
	GalleryRoute: Route$3.update({
		id: "/gallery",
		path: "/gallery",
		getParentRoute: () => Route$7
	}),
	PackagesRoute: Route$2.update({
		id: "/packages",
		path: "/packages",
		getParentRoute: () => Route$7
	}),
	ReviewsRoute: Route$1.update({
		id: "/reviews",
		path: "/reviews",
		getParentRoute: () => Route$7
	}),
	ServicesRoute: Route.update({
		id: "/services",
		path: "/services",
		getParentRoute: () => Route$7
	})
};
var routeTree = Route$7._addFileChildren(rootRouteChildren)._addFileTypes();
var getRouter = () => {
	const queryClient = new QueryClient();
	return createRouter({
		routeTree,
		context: { queryClient },
		scrollRestoration: true,
		defaultPreloadStaleTime: 0
	});
};
//#endregion
export { getRouter };
