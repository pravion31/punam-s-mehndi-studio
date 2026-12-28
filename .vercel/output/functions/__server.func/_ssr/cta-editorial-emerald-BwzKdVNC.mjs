import { r as __toESM } from "../_runtime.mjs";
import { c as require_jsx_runtime, l as require_react } from "../_libs/@radix-ui/react-accordion+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/cta-editorial-emerald-BwzKdVNC.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Counter({ value, suffix = "+", label }) {
	const ref = (0, import_react.useRef)(null);
	const [n, setN] = (0, import_react.useState)(0);
	(0, import_react.useEffect)(() => {
		const el = ref.current;
		if (!el || typeof IntersectionObserver === "undefined") {
			setN(value);
			return;
		}
		let raf = 0;
		const io = new IntersectionObserver((entries) => {
			if (!entries.some((e) => e.isIntersecting)) return;
			io.disconnect();
			const start = performance.now();
			const dur = 1600;
			const tick = (t) => {
				const p = Math.min((t - start) / dur, 1);
				const eased = 1 - Math.pow(1 - p, 3);
				setN(Math.round(value * eased));
				if (p < 1) raf = requestAnimationFrame(tick);
			};
			raf = requestAnimationFrame(tick);
		}, { threshold: .4 });
		io.observe(el);
		return () => {
			io.disconnect();
			cancelAnimationFrame(raf);
		};
	}, [value]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		ref,
		className: "card-luxe px-2.5 py-4 sm:px-5 sm:py-6 text-center",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "font-display text-2xl sm:text-4xl md:text-5xl text-primary",
			children: [n, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-accent",
				children: suffix
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-1.5 sm:mt-2 text-[0.55rem] sm:text-[0.65rem] font-semibold uppercase tracking-[0.14em] sm:tracking-[0.2em] text-muted-foreground",
			children: label
		})]
	});
}
var cta_editorial_emerald_default = "/assets/cta-editorial-emerald-YuyxyT5q.jpg";
//#endregion
export { cta_editorial_emerald_default as n, Counter as t };
