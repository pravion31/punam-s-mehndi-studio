import { r as __toESM } from "../_runtime.mjs";
import { i as INSTAGRAM_URL, l as waLink, n as BRAND } from "./site-BX_WjRIM.mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
import { c as require_jsx_runtime, l as require_react } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Button } from "./button-BDJ1JF8b.mjs";
import { t as Reveal } from "./Reveal-DKz_Xypj.mjs";
import { t as SectionHeading } from "./SectionHeading-BBxxU0sz.mjs";
import { n as cta_editorial_emerald_default, t as Counter } from "./cta-editorial-emerald-BwzKdVNC.mjs";
import { t as m4_default } from "./m4-D7hbspMq.mjs";
import { h as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { E as ArrowRight, T as Award, b as ChevronRight, g as HeartHandshake, i as Sparkles, l as MessageSquareHeart, m as House, n as WandSparkles, p as Instagram, u as MessageCircle, x as ChevronLeft } from "../_libs/lucide-react.mjs";
import { a as m7_default, i as m6_default, n as m3_default, r as m5_default, t as m1_default } from "./m7-Bpv8ZI6a.mjs";
import { n as GalleryGrid, r as hero_editorial_emerald_default, t as GALLERY } from "./hero-editorial-emerald-hhf4UjaI.mjs";
import { r as hero_editorial_sage_default, t as PACKAGES } from "./hero-editorial-sage-yaLfXYJJ.mjs";
import { t as PackageCard } from "./PackageCard-CatphIL9.mjs";
import { n as TestimonialSlider } from "./TestimonialSlider-Dfickzl-.mjs";
import { t as m2_default } from "./m2-BILBnoYR.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-BJtO222L.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var hero_editorial_bride_teal_default = "/assets/hero-editorial-bride-teal-B1AVpDpX.jpg";
var OCCASIONS = [
	{
		title: "Bridal Mehndi",
		desc: "Intricate designs made for your wedding day.",
		img: m1_default,
		alt: "Royal bridal mehndi on a bride's hands by Punam Mehandi Art's"
	},
	{
		title: "Engagement Mehndi",
		desc: "Elegant patterns for your beautiful beginning.",
		img: m3_default,
		alt: "Engagement mehndi design by Punam Mehandi Art's"
	},
	{
		title: "Baby Shower Mehndi",
		desc: "Motherhood-inspired motifs with a personal touch.",
		img: m5_default,
		alt: "Baby shower mehndi design by Punam Mehandi Art's"
	},
	{
		title: "Haldi & Wedding Functions",
		desc: "Fresh designs for every wedding ritual.",
		img: m2_default,
		alt: "Haldi and wedding celebration mehndi by Punam Mehandi Art's"
	},
	{
		title: "Birthday Mehndi",
		desc: "Simple, pretty designs for your celebration.",
		img: m6_default,
		alt: "Delicate celebration mehndi design by Punam Mehandi Art's"
	},
	{
		title: "Teej & Festivals",
		desc: "Festive mehndi for Teej, Karwa Chauth and Diwali.",
		img: m7_default,
		alt: "Festival mehndi design by Punam Mehandi Art's"
	},
	{
		title: "Family Functions",
		desc: "Coordinated designs for the whole family.",
		img: m4_default,
		alt: "Family function mehndi designs by Punam Mehandi Art's"
	},
	{
		title: "Group / Event Mehndi",
		desc: "Guest mehndi managed smoothly at your venue.",
		img: m1_default,
		alt: "Wedding and event group mehndi by Punam Mehandi Art's"
	}
];
var WHY = [
	{
		icon: WandSparkles,
		title: "Personalized Designs",
		desc: "Every design can be customized according to your occasion and preferences."
	},
	{
		icon: Sparkles,
		title: "Fine Detailing",
		desc: "Clean lines, graceful patterns and careful finishing."
	},
	{
		icon: HeartHandshake,
		title: "Natural Mehndi Experience",
		desc: "Traditional mehndi application with focus on comfort and beautiful results."
	},
	{
		icon: Award,
		title: "Designs for Every Occasion",
		desc: "From weddings and engagements to family celebrations."
	},
	{
		icon: House,
		title: "On-Location Service",
		desc: "Availability for selected home, venue and event bookings."
	},
	{
		icon: MessageSquareHeart,
		title: "Personal Consultation",
		desc: "Discuss your design preferences before your special day."
	}
];
var STEPS = [
	{
		n: "01",
		title: "Share Your Occasion",
		desc: "Tell us your date, event type and location."
	},
	{
		n: "02",
		title: "Choose Your Style",
		desc: "Share your preferred style or reference images."
	},
	{
		n: "03",
		title: "Get Your Quote",
		desc: "Receive pricing based on design, coverage and occasion."
	},
	{
		n: "04",
		title: "Confirm Your Date",
		desc: "Reserve your slot."
	},
	{
		n: "05",
		title: "Celebrate Beautifully",
		desc: "Enjoy your customized mehndi experience."
	}
];
var INSTA = [
	{
		src: m1_default,
		alt: "Royal bridal mehndi by Punam Mehandi Art's"
	},
	{
		src: m2_default,
		alt: "Intricate bridal forearms mehndi design"
	},
	{
		src: m3_default,
		alt: "Engagement ceremony mehndi design"
	},
	{
		src: m4_default,
		alt: "Traditional Indian mehndi patterns"
	},
	{
		src: m5_default,
		alt: "Baby shower and festive celebration mehndi"
	},
	{
		src: m6_default,
		alt: "Modern Arabic and floral mehndi design"
	}
];
var HERO_SLIDES = [
	{
		src: hero_editorial_emerald_default,
		alt: "Intricate bridal mehndi artistry on emerald silk by Punam Mehandi Art's",
		label: "Emerald Bridal",
		pos: "md:object-right",
		mobilePos: "object-[72%_center]"
	},
	{
		src: hero_editorial_bride_teal_default,
		alt: "Graceful Indian bride in peacock teal silk showcasing intricate bridal mehndi",
		label: "Peacock Teal Bride",
		pos: "md:object-right",
		mobilePos: "object-[72%_20%]"
	},
	{
		src: hero_editorial_sage_default,
		alt: "Delicate bridal henna hands with white jasmine on muted sage organza",
		label: "Sage Editorial",
		pos: "md:object-right",
		mobilePos: "object-[72%_center]"
	}
];
function Home() {
	const [currentSlide, setCurrentSlide] = (0, import_react.useState)(0);
	const [touchStart, setTouchStart] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		const timer = setInterval(() => {
			setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
		}, 4500);
		return () => clearInterval(timer);
	}, []);
	const handleTouchStart = (e) => {
		if (e.touches[0]) setTouchStart(e.touches[0].clientX);
	};
	const handleTouchEnd = (e) => {
		if (touchStart === null || !e.changedTouches[0]) return;
		const touchEnd = e.changedTouches[0].clientX;
		const diff = touchStart - touchEnd;
		if (diff > 45) setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
		else if (diff < -45) setCurrentSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
		setTouchStart(null);
	};
	const featured = GALLERY.slice(0, 8);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "relative isolate flex min-h-screen min-h-[100svh] items-center overflow-hidden bg-neutral-950",
			onTouchStart: handleTouchStart,
			onTouchEnd: handleTouchEnd,
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "absolute inset-0 -z-20 overflow-hidden bg-neutral-950",
					children: HERO_SLIDES.map((slide, index) => {
						const isActive = index === currentSlide;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: cn("absolute inset-0 transition-opacity duration-[1200ms] ease-in-out", isActive ? "z-10 opacity-100" : "pointer-events-none z-0 opacity-0"),
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: slide.src,
								alt: slide.alt,
								width: 1920,
								height: 1080,
								className: cn("size-full object-cover transition-transform duration-[7000ms] ease-out", slide.mobilePos, slide.pos, isActive ? "scale-105" : "scale-100")
							})
						}, slide.src);
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r from-neutral-950/75 via-neutral-950/35 to-transparent max-md:bg-gradient-to-b max-md:from-neutral-950/65 max-md:via-neutral-950/45 max-md:to-neutral-950/80" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "pointer-events-none absolute inset-0 -z-10 bg-gradient-to-t from-neutral-950/60 via-transparent to-neutral-950/30" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "container-luxe relative z-10 py-28 sm:py-32",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, {
						className: "max-w-xl",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "eyebrow text-[0.65rem] tracking-[0.3em] text-ivory/80",
								children: BRAND
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
								className: "mt-6 font-display text-5xl font-light leading-[1.06] tracking-tight text-ivory sm:text-6xl lg:text-[4.6rem]",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "block",
									children: "Timeless Mehndi,"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "mt-1 block italic text-[#EFE5D5]",
									children: "Artfully Crafted."
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-6 max-w-md text-sm font-light leading-relaxed tracking-wide text-ivory/80 sm:text-base",
								children: "Bespoke bridal & celebration henna artistry in Akola."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-10 flex flex-wrap items-center gap-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									asChild: true,
									variant: "ghost",
									size: "luxeLg",
									className: "w-full rounded-sm bg-ivory px-9 text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-neutral-950 shadow-none transition-all duration-300 hover:bg-[#EFE5D5] hover:text-neutral-950 hover:-translate-y-0.5 sm:w-auto",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
										to: "/contact",
										children: "Book Your Date"
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									asChild: true,
									variant: "ghost",
									size: "luxeLg",
									className: "w-full rounded-sm border border-ivory/40 bg-white/5 px-9 text-[0.72rem] font-medium uppercase tracking-[0.18em] text-ivory backdrop-blur-sm transition-all duration-300 hover:border-ivory hover:bg-white/15 hover:text-ivory hover:-translate-y-0.5 sm:w-auto",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
										to: "/gallery",
										children: "View Gallery"
									})
								})]
							})
						]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "absolute inset-x-0 bottom-8 z-20 sm:bottom-10",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "container-luxe flex items-center justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "font-sans text-[0.68rem] font-medium tracking-[0.22em] text-ivory/75",
								children: [
									String(currentSlide + 1).padStart(2, "0"),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "mx-1.5 text-ivory/35",
										children: "/"
									}),
									String(HERO_SLIDES.length).padStart(2, "0")
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex items-center gap-2",
								children: HERO_SLIDES.map((slide, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setCurrentSlide(idx),
									"aria-label": `Go to slide ${idx + 1}: ${slide.label}`,
									className: cn("h-px cursor-pointer transition-all duration-500", idx === currentSlide ? "w-10 bg-ivory" : "w-5 bg-ivory/35 hover:bg-ivory/70")
								}, slide.src))
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "hidden items-center gap-2.5 sm:flex",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setCurrentSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length),
								"aria-label": "Previous slide",
								className: "inline-flex size-10 cursor-pointer items-center justify-center rounded-full border border-ivory/25 bg-neutral-950/25 text-ivory/85 backdrop-blur-sm transition-all duration-300 hover:border-ivory/70 hover:bg-neutral-950/50 hover:text-ivory",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, { className: "size-4 stroke-[1.5]" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length),
								"aria-label": "Next slide",
								className: "inline-flex size-10 cursor-pointer items-center justify-center rounded-full border border-ivory/25 bg-neutral-950/25 text-ivory/85 backdrop-blur-sm transition-all duration-300 hover:border-ivory/70 hover:bg-neutral-950/50 hover:text-ivory",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "size-4 stroke-[1.5]" })
							})]
						})]
					})
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "motif-bg py-10 sm:py-14 md:py-16 bg-background overflow-hidden",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "container-luxe",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeading, {
					eyebrow: "Occasions",
					title: "Mehndi for Every Celebration",
					subtitle: "From your wedding day to your most cherished family celebrations, find a design created especially for your moment."
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
				delay: 100,
				className: "w-full",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "marquee-track-wrapper mt-8 sm:mt-10 w-full overflow-hidden py-3 select-none",
					"aria-label": "Mehndi celebrations auto-slider",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex w-max animate-marquee-smooth",
						children: [
							0,
							1,
							2,
							3
						].map((trackIdx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex shrink-0 items-center gap-4 sm:gap-5 pr-4 sm:pr-5",
							"aria-hidden": trackIdx > 0,
							children: OCCASIONS.map((o) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "w-[210px] sm:w-[230px] md:w-[250px] lg:w-[260px] shrink-0",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
									to: "/services",
									className: "card-luxe zoom-media group/card flex h-[335px] sm:h-[355px] md:h-[370px] flex-col overflow-hidden rounded-xl border border-accent/25 bg-card transition-all duration-500 hover:border-accent hover:shadow-[var(--shadow-lift)]",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "h-[185px] sm:h-[205px] md:h-[215px] w-full overflow-hidden shrink-0 bg-cream/50",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
											src: o.img,
											alt: o.alt,
											loading: "lazy",
											className: "size-full object-cover object-center transition-transform duration-700 group-hover/card:scale-105"
										})
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-1 flex-col justify-between p-3.5 sm:p-4",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "font-display text-base sm:text-lg text-primary font-medium line-clamp-1",
											children: o.title
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mt-1 text-xs text-muted-foreground line-clamp-2 leading-relaxed",
											children: o.desc
										})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "mt-2.5 inline-flex items-center gap-1.5 text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-accent",
											children: ["Explore", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "size-3 transition-transform duration-500 group-hover/card:translate-x-1" })]
										})]
									})]
								})
							}, `${trackIdx}-${o.title}`))
						}, trackIdx))
					})
				})
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "section-y bg-ivory",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "container-luxe grid items-center gap-12 lg:grid-cols-2 lg:gap-20",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, {
					className: "relative",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "zoom-media overflow-hidden rounded-lg border border-accent/25",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: m3_default,
							alt: "Bridal mehndi artist work by Punam Mehandi Art's",
							loading: "lazy",
							className: "aspect-[4/5] w-full object-cover"
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "pointer-events-none absolute -bottom-5 -right-3 hidden rounded-md border border-accent/40 bg-cream px-6 py-4 shadow-[var(--shadow-lift)] sm:block",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-display text-2xl text-primary",
							children: "Akola, Maharashtra"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[0.6rem] font-semibold uppercase tracking-[0.2em] text-accent",
							children: "On-location bookings available"
						})]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeading, {
						align: "left",
						eyebrow: "Meet the Artist",
						title: "Creating Beautiful Memories, One Design at a Time",
						subtitle: "Punam Mehandi Art's brings creativity, patience and traditional artistry together to create beautiful mehndi designs for weddings, engagements, baby showers, festivals and celebrations."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-10 grid grid-cols-3 gap-3 sm:gap-4",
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
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
						delay: 120,
						className: "mt-9",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							asChild: true,
							variant: "luxe",
							size: "luxeLg",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/about",
								children: "Discover My Story"
							})
						})
					})
				] })]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "relative w-full overflow-hidden bg-black",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("video", {
				src: "/mehndi-celebration-highlights.mp4",
				autoPlay: true,
				loop: true,
				muted: true,
				playsInline: true,
				preload: "auto",
				className: "w-full h-[60vh] sm:h-[75vh] md:h-[88vh] lg:h-[92vh] min-h-[460px] sm:min-h-[540px] md:min-h-[640px] lg:min-h-[720px] object-cover block mx-auto",
				poster: cta_editorial_emerald_default,
				children: "Your browser does not support the video tag."
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "motif-bg section-y bg-ivory",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "container-luxe",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeading, {
						eyebrow: "Portfolio",
						title: "A Glimpse of My Art",
						subtitle: "Every hand becomes a canvas. Explore some of our signature designs."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-12",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GalleryGrid, { items: featured })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
						className: "mt-12 text-center",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							asChild: true,
							variant: "luxe",
							size: "luxeLg",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/gallery",
								children: "View Full Gallery"
							})
						})
					})
				]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "section-y bg-cream",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "container-luxe",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeading, {
					eyebrow: "Why Us",
					title: `Why Choose ${BRAND}`
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3",
					children: WHY.map((w, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
						delay: i % 3 * 110,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "card-luxe h-full p-7",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "inline-flex size-12 items-center justify-center rounded-md border border-accent/40 text-accent",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(w.icon, { className: "size-5" })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "mt-5 font-display text-xl text-primary",
									children: w.title
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-2 text-sm leading-relaxed text-muted-foreground",
									children: w.desc
								})
							]
						})
					}, w.title))
				})]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "section-y bg-wine-deep",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "container-luxe",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeading, {
					tone: "light",
					eyebrow: "The Process",
					title: "Your Mehndi Journey",
					subtitle: "A simple, personal path from your first message to your celebration."
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative mt-16",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute left-[1.45rem] top-2 bottom-2 w-px bg-gradient-to-b from-transparent via-accent/45 to-transparent md:left-0 md:right-0 md:top-[1.45rem] md:bottom-auto md:h-px md:w-auto md:bg-gradient-to-r" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
						className: "grid gap-9 md:grid-cols-5 md:gap-5",
						children: STEPS.map((s, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, {
							delay: i * 120,
							as: "li",
							className: "relative flex gap-5 md:block",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "relative z-10 inline-flex size-12 shrink-0 items-center justify-center rounded-full border border-accent/50 bg-wine-deep font-display text-lg text-accent",
								children: s.n
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "md:mt-6",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "font-display text-xl text-ivory",
									children: s.title
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-2 text-sm leading-relaxed text-ivory/60",
									children: s.desc
								})]
							})]
						}, s.n))
					})]
				})]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "section-y bg-background",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "container-luxe",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeading, {
						eyebrow: "Packages",
						title: "Packages for Every Celebration",
						subtitle: "Starting prices for the most requested mehndi styles."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4",
						children: PACKAGES.slice(0, 4).map((p, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
							delay: i % 4 * 100,
							className: "h-full",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PackageCard, { pkg: p })
						}, p.name))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, {
						className: "mt-10 text-center",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mx-auto max-w-2xl text-xs italic text-muted-foreground",
							children: "Final pricing may vary depending on design complexity, coverage, location and customization."
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							asChild: true,
							variant: "outlineLuxe",
							size: "luxeLg",
							className: "mt-7",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/packages",
								children: "View All Packages"
							})
						})]
					})
				]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "motif-bg section-y bg-ivory",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "container-luxe",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeading, {
						eyebrow: "Testimonials",
						title: "Words From Happy Clients"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-14",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TestimonialSlider, {})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
						className: "mt-10 text-center",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							asChild: true,
							variant: "outlineLuxe",
							size: "luxe",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/reviews",
								children: "Read All Reviews"
							})
						})
					})
				]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "section-y bg-cream",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "container-luxe",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeading, {
						eyebrow: "@punammehandiarts",
						title: "Follow the Art",
						subtitle: "See our latest designs, bridal creations and festive mehndi inspiration."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6",
						children: INSTA.map((img, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
							delay: i % 6 * 80,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
								href: INSTAGRAM_URL,
								target: "_blank",
								rel: "noreferrer",
								className: "zoom-media group relative block overflow-hidden rounded-md border border-accent/20",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: img.src,
									alt: img.alt,
									loading: "lazy",
									className: "aspect-square w-full object-cover"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "absolute inset-0 flex items-center justify-center bg-wine-deep/70 opacity-0 transition-opacity duration-500 group-hover:opacity-100",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Instagram, { className: "size-6 text-accent" })
								})]
							})
						}, img.alt))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
						className: "mt-11 text-center",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							asChild: true,
							variant: "luxe",
							size: "luxeLg",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
								href: INSTAGRAM_URL,
								target: "_blank",
								rel: "noreferrer",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Instagram, { className: "size-4" }),
									"Follow ",
									BRAND
								]
							})
						})
					})
				]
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
								children: "Book Your Date"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "mt-5 text-3xl leading-tight text-ivory drop-shadow-[0_4px_18px_rgba(0,0,0,0.85)] sm:text-4xl md:text-5xl [font-family:'Playfair_Display',var(--font-display),serif]",
								children: "Your Special Day Deserves Special Mehndi"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-4 text-sm text-ivory/85 drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)] md:text-base",
								children: "Let's create something beautiful for your celebration."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-9 flex flex-wrap justify-center gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									asChild: true,
									variant: "onDark",
									size: "luxeLg",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
										to: "/contact",
										children: "Book Your Date"
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									asChild: true,
									variant: "whatsapp",
									size: "luxeLg",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
										href: waLink(),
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
export { Home as component };
