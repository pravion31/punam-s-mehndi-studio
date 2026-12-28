import { r as __toESM } from "../_runtime.mjs";
import { l as waLink, n as BRAND, o as PHONE_DISPLAY, s as PHONE_TEL } from "./site-BX_WjRIM.mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
import { a as Trigger2, c as require_jsx_runtime, i as Root2, l as require_react, n as Header, r as Item, t as Content2 } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { S as ChevronDown, a as Send, f as MapPin, m as House, s as Phone, u as MessageCircle, v as Compass, y as Clock } from "../_libs/lucide-react.mjs";
import { t as cta_editorial_olive_default } from "./cta-editorial-olive-ChJuBGIR.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/contact-D6r69KBB.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var Accordion = Root2;
var AccordionItem = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Item, {
	ref,
	className: cn("border-b", className),
	...props
}));
AccordionItem.displayName = "AccordionItem";
var AccordionTrigger = import_react.forwardRef(({ className, children, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Header, {
	className: "flex",
	children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Trigger2, {
		ref,
		className: cn("flex flex-1 items-center justify-between py-4 text-sm font-medium cursor-pointer transition-all hover:underline text-left [&[data-state=open]>svg]:rotate-180", className),
		...props,
		children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: "h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200" })]
	})
}));
AccordionTrigger.displayName = Trigger2.displayName;
var AccordionContent = import_react.forwardRef(({ className, children, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Content2, {
	ref,
	className: "overflow-hidden text-sm data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down",
	...props,
	children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: cn("pb-4 pt-0", className),
		children
	})
}));
AccordionContent.displayName = Content2.displayName;
var PRICE_OVERVIEW = [
	{
		name: "Bridal Mehndi:",
		price: "₹4,000"
	},
	{
		name: "Arabic Mehndi:",
		price: "₹400"
	},
	{
		name: "Engagement Mehndi:",
		price: "₹2,000"
	},
	{
		name: "Baby Shower Mehndi:",
		price: "₹2,000"
	}
];
var PACKAGES_OPTIONS = [
	"Bridal Mehndi (From ₹4,000)",
	"Arabic Mehndi (From ₹400)",
	"Engagement Mehndi (From ₹2,000)",
	"Baby Shower Mehndi (From ₹2,000)",
	"Haldi & Wedding Guest Mehndi",
	"Festival / Special Occasion"
];
var LOCATION_OPTIONS = [
	"Doorstep Home Visit (Akola)",
	"Visit Our Studio (Kanehri Saraf, Akola)",
	"Venue / Outside Akola (By appointment)"
];
var FAQS = [
	{
		id: "item-1",
		question: "How far in advance should I book for Bridal Mehndi?",
		answer: "We recommend booking 1 to 3 months in advance, especially during peak wedding seasons (October to May) to ensure your date and preferred timings are reserved."
	},
	{
		id: "item-2",
		question: "Do you offer home visits / venue services in Akola?",
		answer: "Yes, we provide doorstep home visits and on-venue mehndi services across Akola city and surrounding regions for bridal, sangeet, and family events. Prior appointment is required."
	},
	{
		id: "item-3",
		question: "What are the starting prices for different Mehndi styles?",
		answer: "Our bridal mehndi packages start from ₹4,000, Arabic mehndi from ₹400, and engagement / baby shower designs from ₹2,000. Group bookings and customized packages are also available."
	},
	{
		id: "item-4",
		question: "Are your henna cones 100% natural and safe for sensitive skin?",
		answer: "Yes, 100%. We prepare our henna paste using pure, triple-filtered organic Sojat henna powder, eucalyptus oil, and tea tree essential oil with zero chemicals, PPD, or synthetic dyes."
	},
	{
		id: "item-5",
		question: "How can I ensure a rich dark stain for my wedding day?",
		answer: "Leave the henna paste on for at least 6–8 hours (or overnight). Scrape off gently without washing with water for 12 hours, and apply clove steam or mustard/coconut oil for a deep, long-lasting maroon stain."
	}
];
function ContactPage() {
	const [name, setName] = (0, import_react.useState)("");
	const [phone, setPhone] = (0, import_react.useState)("");
	const [occasion, setOccasion] = (0, import_react.useState)(PACKAGES_OPTIONS[0]);
	const [date, setDate] = (0, import_react.useState)("");
	const [locationPreference, setLocationPreference] = (0, import_react.useState)(LOCATION_OPTIONS[0]);
	const [notes, setNotes] = (0, import_react.useState)("");
	const handleSubmit = (e) => {
		e.preventDefault();
		const message = [
			`*New Booking Request - ${BRAND}*`,
			`• *Name:* ${name || "Not provided"}`,
			`• *Phone:* ${phone || "Not provided"}`,
			`• *Occasion / Package:* ${occasion}`,
			`• *Event / Booking Date:* ${date || "Flexible / To be confirmed"}`,
			`• *Service Location:* ${locationPreference}`,
			notes ? `• *Special Notes:* ${notes}` : ""
		].filter(Boolean).join("\n");
		const url = waLink(message);
		window.open(url, "_blank", "noopener,noreferrer");
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen bg-[#FAF6F0]",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "relative isolate overflow-hidden pt-28 pb-16 text-center sm:pt-32 sm:pb-20 md:pt-36 md:pb-24",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: cta_editorial_olive_default,
					alt: "Punam Mehandi Art's bridal henna hands on olive linen",
					className: "absolute inset-0 -z-20 size-full object-cover object-center"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 -z-10 bg-gradient-to-b from-neutral-950/65 via-neutral-950/55 to-neutral-950/80" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "font-display text-3xl font-medium tracking-tight text-ivory sm:text-4xl md:text-5xl",
						children: "Book Your Session & Contact Us"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mx-auto mt-3 max-w-2xl text-sm text-ivory/80 sm:text-base",
						children: "Reserve your wedding or event date with Punam Mehandi Art's in Kanehri Saraf, Akola."
					})]
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "py-10 md:py-14 mb-10 sm:mb-14 md:mb-16",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto w-full max-w-7xl px-3 sm:px-6 lg:px-8",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-1 items-start gap-8 lg:grid-cols-12",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-col justify-between rounded-2xl border border-amber-200/60 bg-card p-6 shadow-[0_4px_20px_-8px_rgba(74,23,40,0.08)] sm:p-8 lg:col-span-5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "font-display text-2xl font-semibold tracking-tight text-primary md:text-3xl",
									children: BRAND
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-2 text-xs leading-relaxed text-muted-foreground md:text-sm",
									children: "Whether you need royal bridal arms or quick festival mehndi, we are here to make your hands look stunning."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-6 space-y-4",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-3.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "flex size-10 shrink-0 items-center justify-center rounded-full bg-[#FCECEE] text-primary",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { className: "size-4" })
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-[0.62rem] font-bold uppercase tracking-wider text-muted-foreground",
												children: "Phone / WhatsApp"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
												href: PHONE_TEL,
												className: "text-sm font-semibold text-foreground transition-colors hover:text-primary",
												children: ["+91 ", PHONE_DISPLAY]
											})] })]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-3.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "flex size-10 shrink-0 items-center justify-center rounded-full bg-[#FCECEE] text-primary",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "size-4" })
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-[0.62rem] font-bold uppercase tracking-wider text-muted-foreground",
												children: "Studio & Booking Address"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-sm font-semibold text-foreground",
												children: "Kanehri Saraf, Akola, Maharashtra"
											})] })]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-3.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "flex size-10 shrink-0 items-center justify-center rounded-full bg-[#FCECEE] text-primary",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "size-4" })
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-[0.62rem] font-bold uppercase tracking-wider text-muted-foreground",
												children: "Studio Hours"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-sm font-semibold text-foreground",
												children: "Mon – Sun: 9:00 AM – 9:00 PM"
											})] })]
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-7 rounded-xl border border-amber-200/60 bg-[#FFF9F3] p-4 sm:p-5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "font-display text-sm font-semibold text-primary sm:text-base",
										children: "Starting Price Overview"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "mt-3 divide-y divide-amber-200/40 text-xs sm:text-sm",
										children: PRICE_OVERVIEW.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between py-2 text-foreground/80 first:pt-1 last:pb-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-medium",
												children: item.name
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-bold text-foreground",
												children: item.price
											})]
										}, item.name))
									})]
								})
							] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
								href: waLink(),
								target: "_blank",
								rel: "noreferrer",
								className: "mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-[#25D366] px-4 py-3.5 text-xs font-semibold text-white shadow-sm transition-all duration-300 hover:bg-[#20ba59] hover:shadow-md sm:text-sm",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "size-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
									"Direct WhatsApp Chat (",
									PHONE_DISPLAY,
									")"
								] })]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-2xl border border-amber-200/60 bg-card p-6 shadow-[0_4px_20px_-8px_rgba(74,23,40,0.08)] sm:p-8 lg:col-span-7",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "font-display text-2xl font-semibold tracking-tight text-primary md:text-3xl",
									children: "Reserve Your Booking"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-2 text-xs leading-relaxed text-muted-foreground md:text-sm",
									children: "Fill in your event details below to submit a direct booking request."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
									onSubmit: handleSubmit,
									className: "mt-6 space-y-4",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "grid grid-cols-1 gap-4 sm:grid-cols-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
												className: "block text-xs font-semibold text-foreground/90",
												children: ["Your Name ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-destructive",
													children: "*"
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "text",
												required: true,
												value: name,
												onChange: (e) => setName(e.target.value),
												placeholder: "e.g. Pooja Deshmukh",
												className: "mt-1.5 w-full rounded-lg border border-amber-200/80 bg-[#FFFDFB] px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/60 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
											})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
												className: "block text-xs font-semibold text-foreground/90",
												children: ["WhatsApp / Phone Number ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-destructive",
													children: "*"
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "tel",
												required: true,
												value: phone,
												onChange: (e) => setPhone(e.target.value),
												placeholder: "e.g. 9876543210",
												className: "mt-1.5 w-full rounded-lg border border-amber-200/80 bg-[#FFFDFB] px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/60 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
											})] })]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "grid grid-cols-1 gap-4 sm:grid-cols-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
												className: "block text-xs font-semibold text-foreground/90",
												children: ["Occasion / Package ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-destructive",
													children: "*"
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
												value: occasion,
												onChange: (e) => setOccasion(e.target.value),
												className: "mt-1.5 w-full rounded-lg border border-amber-200/80 bg-[#FFFDFB] px-3.5 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary",
												children: PACKAGES_OPTIONS.map((pkg) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
													value: pkg,
													children: pkg
												}, pkg))
											})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
												className: "block text-xs font-semibold text-foreground/90",
												children: ["Event / Booking Date ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-destructive",
													children: "*"
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "date",
												required: true,
												value: date,
												onChange: (e) => setDate(e.target.value),
												className: "mt-1.5 w-full rounded-lg border border-amber-200/80 bg-[#FFFDFB] px-3.5 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
											})] })]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											className: "block text-xs font-semibold text-foreground/90",
											children: "Service Location Preference"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
											value: locationPreference,
											onChange: (e) => setLocationPreference(e.target.value),
											className: "mt-1.5 w-full rounded-lg border border-amber-200/80 bg-[#FFFDFB] px-3.5 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary",
											children: LOCATION_OPTIONS.map((loc) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: loc,
												children: loc
											}, loc))
										})] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											className: "block text-xs font-semibold text-foreground/90",
											children: "Special Requirements / Design Notes"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
											rows: 3,
											value: notes,
											onChange: (e) => setNotes(e.target.value),
											placeholder: "Describe specific motifs, number of family members, or venue details...",
											className: "mt-1.5 w-full resize-none rounded-lg border border-amber-200/80 bg-[#FFFDFB] px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/60 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
										})] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "submit",
											className: "mt-4 flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-wine-deep px-6 py-3.5 text-sm font-medium text-white shadow-md transition-all duration-300 hover:bg-[#38111e] hover:shadow-lg",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { className: "size-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Send Booking Request via WhatsApp" })]
										})
									]
								})
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-12 rounded-3xl border border-amber-200/50 bg-[#FFF9F3] p-6 sm:p-8 md:p-10",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-1 items-center gap-8 lg:grid-cols-12",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "lg:col-span-7",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "inline-flex items-center gap-1.5 rounded-full border border-rose-200/80 bg-rose-50 px-3 py-1 text-xs font-semibold text-primary",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "size-3.5 text-primary" }), "Akola Studio & Doorstep Service"]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										className: "mt-3 font-display text-2xl font-semibold tracking-tight text-primary md:text-3xl",
										children: "Visit Our Studio or Book Home Service"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "mt-4 rounded-xl border border-amber-200/50 bg-white p-4 shadow-xs",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "font-display text-base font-semibold text-primary",
											children: "Punam Mehandi Art's Studio"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs text-muted-foreground",
											children: "Kanehri Saraf, Akola, Maharashtra"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "mt-5 space-y-3.5 text-xs sm:text-sm",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-start gap-3",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full bg-amber-100/70 text-amber-900",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(House, { className: "size-3.5" })
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
													className: "leading-relaxed",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
															className: "font-semibold text-foreground",
															children: "Doorstep Home Service:"
														}),
														" ",
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "text-muted-foreground",
															children: "Available for Weddings, Sangeet & Godh Bharai across Akola"
														})
													]
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-start gap-3",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full bg-amber-100/70 text-amber-900",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "size-3.5" })
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
													className: "leading-relaxed",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
															className: "font-semibold text-foreground",
															children: "Operating Hours:"
														}),
														" ",
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "text-muted-foreground",
															children: "Monday – Sunday: 9:00 AM – 9:00 PM (Prior appointment recommended)"
														})
													]
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-start gap-3",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full bg-amber-100/70 text-amber-900",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Compass, { className: "size-3.5" })
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
													className: "leading-relaxed",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
															className: "font-semibold text-foreground",
															children: "Central Landmark:"
														}),
														" ",
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "text-muted-foreground",
															children: "Located conveniently in Kanehri Saraf area"
														})
													]
												})]
											})
										]
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-col items-center justify-center rounded-2xl border border-accent/25 bg-gradient-to-br from-[#38111E] to-[#220710] p-8 text-center text-ivory shadow-xl lg:col-span-5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "flex size-14 items-center justify-center rounded-full border border-amber-400/40 bg-wine/40 text-amber-300",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Compass, { className: "size-6" })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "mt-4 font-display text-2xl text-ivory",
										children: "Kanehri Saraf, Akola"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-2 max-w-xs text-xs leading-relaxed text-ivory/70 sm:text-sm",
										children: "Serving clients across all major areas of Akola city and surrounding districts."
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
										href: "https://www.google.com/maps/search/?api=1&query=Kanehri+Saraf+Akola+Maharashtra",
										target: "_blank",
										rel: "noreferrer",
										className: "mt-6 inline-flex items-center gap-2 rounded-xl bg-[#C7A165] px-5 py-3 text-xs font-semibold uppercase tracking-wider text-[#2C1A17] shadow transition-all duration-300 hover:bg-[#b89154] hover:shadow-md",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Compass, { className: "size-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Open Directions in Google Maps" })]
									})
								]
							})]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mx-auto mt-16 max-w-5xl",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "text-center",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "inline-block rounded-full bg-amber-100 px-3 py-1 text-[0.65rem] font-bold uppercase tracking-widest text-amber-800",
									children: "FAQ"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "mt-3 font-display text-3xl text-primary sm:text-4xl",
									children: "Frequently Asked Questions"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-2 text-xs text-muted-foreground sm:text-sm",
									children: "Have questions about booking, stain care, or rates? Find your answers below."
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-8",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Accordion, {
								type: "single",
								collapsible: true,
								defaultValue: "item-1",
								className: "space-y-3",
								children: FAQS.map((faq) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AccordionItem, {
									value: faq.id,
									className: "rounded-xl border border-amber-200/50 bg-white px-5 shadow-xs",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AccordionTrigger, {
										className: "py-4 text-left font-display text-base font-medium text-foreground hover:no-underline sm:text-lg",
										children: faq.question
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AccordionContent, {
										className: "pb-4 text-xs leading-relaxed text-muted-foreground sm:text-sm",
										children: faq.answer
									})]
								}, faq.id))
							})
						})]
					})
				]
			})
		})]
	});
}
//#endregion
export { ContactPage as component };
