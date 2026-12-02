import { r as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/use-now-gj5Z5d7i.js
var import_react = /* @__PURE__ */ __toESM(require_react());
/** Ticks once a second so timers and SLA colours stay live. */
function useNow(intervalMs = 1e3) {
	const [now, setNow] = (0, import_react.useState)(() => Date.now());
	(0, import_react.useEffect)(() => {
		const id = setInterval(() => setNow(Date.now()), intervalMs);
		return () => clearInterval(id);
	}, [intervalMs]);
	return now;
}
//#endregion
export { useNow as t };
