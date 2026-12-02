import { r as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { M as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { o as cn } from "./store--fQOkvEe.mjs";
import { O as Delete } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/PinPad-BjdrR5wt.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var KEYS = [
	"1",
	"2",
	"3",
	"4",
	"5",
	"6",
	"7",
	"8",
	"9"
];
/**
* Touch PIN pad (4 to 6 digits). `onTry` is called from the 4th digit on and returns true
* when the PIN is accepted, so a valid PIN signs in without pressing anything else.
*/
function PinPad({ onTry, listenKeyboard = true }) {
	const [pin, setPin] = (0, import_react.useState)("");
	const [error, setError] = (0, import_react.useState)(false);
	const pinRef = (0, import_react.useRef)("");
	const tryRef = (0, import_react.useRef)(onTry);
	tryRef.current = onTry;
	const update = (0, import_react.useCallback)((value) => {
		pinRef.current = value;
		setPin(value);
	}, []);
	const push = (0, import_react.useCallback)((digit) => {
		setError(false);
		const next = (pinRef.current + digit).slice(0, 6);
		if (next.length >= 4 && tryRef.current(next)) return update("");
		if (next.length === 6) {
			setError(true);
			return update("");
		}
		update(next);
	}, [update]);
	const back = (0, import_react.useCallback)(() => update(pinRef.current.slice(0, -1)), [update]);
	const submit = (0, import_react.useCallback)(() => {
		const current = pinRef.current;
		if (current.length < 4 || !tryRef.current(current)) setError(true);
		update("");
	}, [update]);
	(0, import_react.useEffect)(() => {
		if (!listenKeyboard) return;
		const onKey = (e) => {
			if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
			if (/^\d$/.test(e.key)) push(e.key);
			else if (e.key === "Backspace") back();
			else if (e.key === "Enter") submit();
		};
		window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	}, [
		listenKeyboard,
		push,
		back,
		submit
	]);
	const key = "touch h-16 rounded-xl border bg-card text-2xl font-semibold num shadow-xs transition-colors hover:bg-accent active:bg-primary active:text-primary-foreground focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto w-full max-w-xs",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mb-2 flex h-10 items-center justify-center gap-3",
				"aria-label": `PIN: ${pin.length} dígitos`,
				children: Array.from({ length: 6 }, (_, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: cn("size-3.5 rounded-full border-2 transition-colors", i < pin.length ? "border-primary bg-primary" : i < 4 ? "border-input" : "border-border") }, i))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				role: "alert",
				className: cn("mb-3 h-5 text-center text-sm font-medium text-danger", !error && "invisible"),
				children: "PIN incorrecto. Intenta de nuevo."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-3 gap-3",
				children: [
					KEYS.map((k) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: key,
						onClick: () => push(k),
						children: k
					}, k)),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: cn(key, "text-base"),
						onClick: back,
						"aria-label": "Borrar",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Delete, { className: "mx-auto size-6" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: key,
						onClick: () => push("0"),
						children: "0"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: cn(key, "bg-primary text-base text-primary-foreground hover:bg-primary/90"),
						onClick: submit,
						children: "Entrar"
					})
				]
			})
		]
	});
}
//#endregion
export { PinPad as t };
