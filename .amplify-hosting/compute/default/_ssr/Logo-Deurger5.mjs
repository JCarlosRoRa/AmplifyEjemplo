import { M as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { o as cn } from "./store--fQOkvEe.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/Logo-Deurger5.js
var import_jsx_runtime = require_jsx_runtime();
function Logo({ className, compact = false }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
		className: cn("inline-flex items-center gap-2", className),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
			viewBox: "0 0 64 64",
			className: "size-9 shrink-0",
			"aria-hidden": "true",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
					width: "64",
					height: "64",
					rx: "14",
					className: "fill-ember"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
					d: "M33 8c2 9-9 13-9 25 0 3 1 6 3 8-1-6 2-9 5-12 0 6 6 8 6 15 0 2-.5 4-1.5 5.5C42 46 45 41 45 35c0-8-5-12-7-16-1.5-3-2-6-5-11z",
					className: "fill-primary"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
					d: "M32 56c-6 0-10-4-10-9 0-4 3-6 4.5-9 1 3 3 4 3 4s0-6 4-9c0 5 6 8 6 14 0 5-3 9-7.5 9z",
					className: "fill-warning"
				})
			]
		}), !compact && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			className: "font-display text-xl font-extrabold tracking-tight",
			children: ["Brasa", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-primary",
				children: "OS"
			})]
		})]
	});
}
//#endregion
export { Logo as t };
