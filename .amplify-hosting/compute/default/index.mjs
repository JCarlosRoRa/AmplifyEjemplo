globalThis.__nitro_main__ = import.meta.url;
import { a as toEventHandler, i as defineLazyEventHandler, n as HTTPError, r as defineHandler, t as H3Core } from "./_libs/h3+rou3+srvx.mjs";
import { i as withoutTrailingSlash, n as joinURL, r as withLeadingSlash, t as decodePath } from "./_libs/ufo.mjs";
import { i as toNodeHandler, r as NodeResponse } from "./_libs/h3-v2+rou3+srvx.mjs";
import { Server } from "node:http";
import { promises } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";
//#region #nitro-vite-setup
function lazyService(loader) {
	let promise, mod;
	return { fetch(req) {
		if (mod) return mod.fetch(req);
		if (!promise) promise = loader().then((_mod) => mod = _mod.default || _mod);
		return promise.then((mod) => mod.fetch(req));
	} };
}
var services = { ["ssr"]: lazyService(() => import("./_ssr/ssr.mjs")) };
globalThis.__nitro_vite_envs__ = services;
//#endregion
//#region node_modules/nitro/dist/runtime/internal/route-rules.mjs
var headers = ((m) => function headersRouteRule(event) {
	for (const [key, value] of Object.entries(m.options || {})) event.res.headers.set(key, value);
});
//#endregion
//#region #nitro/virtual/public-assets-data
var public_assets_data_default = {
	"/favicon.svg": {
		"type": "image/svg+xml",
		"etag": "\"17d-6GfvU5ctexdKXzAobwahN8di11Q\"",
		"mtime": "2026-12-02T02:15:18.854Z",
		"size": 381,
		"path": "../../static/favicon.svg"
	},
	"/assets/barra-ChvdT5FD.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"939-/CONZmf4bICMHuGcxiXgXy3QZQs\"",
		"mtime": "2026-12-02T03:56:07.709Z",
		"size": 2361,
		"path": "../../static/assets/barra-ChvdT5FD.js"
	},
	"/assets/admin-B7T3n-d0.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"144b-S8FI5rquZSXWh9Jo54yXtPJAwho\"",
		"mtime": "2026-12-02T03:56:07.708Z",
		"size": 5195,
		"path": "../../static/assets/admin-B7T3n-d0.js"
	},
	"/robots.txt": {
		"type": "text/plain; charset=utf-8",
		"etag": "\"a0-CKGXSIe7TSsqDTmGm/nY1t/o5d0\"",
		"mtime": "2026-12-02T02:15:18.854Z",
		"size": 160,
		"path": "../../static/robots.txt"
	},
	"/assets/bell-ring-CwYTgdeZ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"183-UVMTsrax700CL0ngT8l2jTsAKQ4\"",
		"mtime": "2026-12-02T03:56:07.711Z",
		"size": 387,
		"path": "../../static/assets/bell-ring-CwYTgdeZ.js"
	},
	"/assets/button-l9EH9WPX.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"35ce-1rqbIwL9tWOBdWJ5f257KHnuj0s\"",
		"mtime": "2026-12-02T03:56:07.711Z",
		"size": 13774,
		"path": "../../static/assets/button-l9EH9WPX.js"
	},
	"/assets/caja-skPsR2y8.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4f-0+DVOPukdP6R51HmUKjvKa4dg08\"",
		"mtime": "2026-12-02T03:56:07.712Z",
		"size": 79,
		"path": "../../static/assets/caja-skPsR2y8.js"
	},
	"/assets/CashierScreen-BAxiPryA.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"61de-hjASAsxpD0hjtrtqgqp9RSQZQ8o\"",
		"mtime": "2026-12-02T03:56:07.704Z",
		"size": 25054,
		"path": "../../static/assets/CashierScreen-BAxiPryA.js"
	},
	"/assets/checkbox-DCFYn8Sn.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1179-Xx1hKgOddPYqICuxeZK8+k4D6V8\"",
		"mtime": "2026-12-02T03:56:07.714Z",
		"size": 4473,
		"path": "../../static/assets/checkbox-DCFYn8Sn.js"
	},
	"/assets/comanda._orderId-DmbaFyWS.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3e0c-Jhthpp9RxEjjfReuGDzZbZ7iZzc\"",
		"mtime": "2026-12-02T03:56:07.716Z",
		"size": 15884,
		"path": "../../static/assets/comanda._orderId-DmbaFyWS.js"
	},
	"/assets/check-Cdiu_WI_.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"72-xSplZlyybyw7OFL76MHrF49XrPg\"",
		"mtime": "2026-12-02T03:56:07.713Z",
		"size": 114,
		"path": "../../static/assets/check-Cdiu_WI_.js"
	},
	"/assets/cocina-BgLpQMRr.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"bf-CMFAVJHW6w31w5kWOaLtt4jFUgc\"",
		"mtime": "2026-12-02T03:56:07.715Z",
		"size": 191,
		"path": "../../static/assets/cocina-BgLpQMRr.js"
	},
	"/assets/comedor-cdJexyry.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3282-kkFqKBjwm4Jztj0kZ8GImIJn5ls\"",
		"mtime": "2026-12-02T03:56:07.716Z",
		"size": 12930,
		"path": "../../static/assets/comedor-cdJexyry.js"
	},
	"/assets/corte-C0ujiYC1.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2b05-KZY9gQryKKfUqv2dJuhfja5KtHc\"",
		"mtime": "2026-12-02T03:56:07.717Z",
		"size": 11013,
		"path": "../../static/assets/corte-C0ujiYC1.js"
	},
	"/assets/dist-D34KN55b.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1c7b-Sf6JfGJzEvaSOzAPsBPVUeADg4s\"",
		"mtime": "2026-12-02T03:56:07.718Z",
		"size": 7291,
		"path": "../../static/assets/dist-D34KN55b.js"
	},
	"/assets/dist-DPU2Vo7A.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"27d-K8EJR2s6Qc6ZXPlVoR+VrLEqTW4\"",
		"mtime": "2026-12-02T03:56:07.719Z",
		"size": 637,
		"path": "../../static/assets/dist-DPU2Vo7A.js"
	},
	"/assets/dist-SG9dk6LX.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"6a30-yZPCDTeVWogusqPoY8MK7ILf2Jc\"",
		"mtime": "2026-12-02T03:56:07.720Z",
		"size": 27184,
		"path": "../../static/assets/dist-SG9dk6LX.js"
	},
	"/assets/flame-DAB0i6y0.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"bd-2MrFUYUQ0kgIrWJSbYDCe5J+GZQ\"",
		"mtime": "2026-12-02T03:56:07.722Z",
		"size": 189,
		"path": "../../static/assets/flame-DAB0i6y0.js"
	},
	"/assets/dialog-BnOi0Vae.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"77f-GtgenrDdYQKC6bb0r/+A16O+kKk\"",
		"mtime": "2026-12-02T03:56:07.717Z",
		"size": 1919,
		"path": "../../static/assets/dialog-BnOi0Vae.js"
	},
	"/assets/input-D1kD8A-h.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"26b-RjLP640UP2feapmFXGpLTLzyyLg\"",
		"mtime": "2026-12-02T03:56:07.723Z",
		"size": 619,
		"path": "../../static/assets/input-D1kD8A-h.js"
	},
	"/assets/inventario-DX3jFguj.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2e58-7CATcbzWHhPFZF8F+djfyDW7mfo\"",
		"mtime": "2026-12-02T03:56:07.723Z",
		"size": 11864,
		"path": "../../static/assets/inventario-DX3jFguj.js"
	},
	"/assets/index-CMZes2Gm.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"512ca-Xr8A2OrCyN6xQzvIiWWZqWW86VM\"",
		"mtime": "2026-12-02T03:56:07.703Z",
		"size": 332490,
		"path": "../../static/assets/index-CMZes2Gm.js"
	},
	"/assets/lock-C72bmphb.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"141-/ynhvGusBTiCLMC77JCMytH5TFk\"",
		"mtime": "2026-12-02T03:56:07.725Z",
		"size": 321,
		"path": "../../static/assets/lock-C72bmphb.js"
	},
	"/assets/label-CEkMKnxd.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2ab-pe5zGQHSyyyW/l9uKSghQJcEHBA\"",
		"mtime": "2026-12-02T03:56:07.724Z",
		"size": 683,
		"path": "../../static/assets/label-CEkMKnxd.js"
	},
	"/assets/Logo-BLGZF-bL.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"36d-Xo3oFqhrkNd6uO1MEO7HuEfYAm8\"",
		"mtime": "2026-12-02T03:56:07.705Z",
		"size": 877,
		"path": "../../static/assets/Logo-BLGZF-bL.js"
	},
	"/assets/plus-CaAMBGNa.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"8f-jEti2XRsLXbZVsO3eMhTaAew8mg\"",
		"mtime": "2026-12-02T03:56:07.725Z",
		"size": 143,
		"path": "../../static/assets/plus-CaAMBGNa.js"
	},
	"/assets/PinPad-dbhSKyNG.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"9f8-zSk4cFwZJEn6y1F7LZb0CsgQDEU\"",
		"mtime": "2026-12-02T03:56:07.705Z",
		"size": 2552,
		"path": "../../static/assets/PinPad-dbhSKyNG.js"
	},
	"/assets/routes-BopuVacB.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"133b-nDrshk9m5phC6Zecblwa0NUev9I\"",
		"mtime": "2026-12-02T03:56:07.726Z",
		"size": 4923,
		"path": "../../static/assets/routes-BopuVacB.js"
	},
	"/assets/search-DEkA0eY6.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"a4-VaPr5UBkZt4V2U5bAJirp8QPJUg\"",
		"mtime": "2026-12-02T03:56:07.727Z",
		"size": 164,
		"path": "../../static/assets/search-DEkA0eY6.js"
	},
	"/assets/select-aazyxUlx.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"bb2b-hi+kX5RlngB2975BweFD+NeVTPs\"",
		"mtime": "2026-12-02T03:56:07.728Z",
		"size": 47915,
		"path": "../../static/assets/select-aazyxUlx.js"
	},
	"/assets/session-CfWyeIe3.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"b635-73eiW8Ms6bHG4qsRyjykUzjRjHA\"",
		"mtime": "2026-12-02T03:56:07.729Z",
		"size": 46645,
		"path": "../../static/assets/session-CfWyeIe3.js"
	},
	"/assets/send-Ccb8HaD8.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"118-ROyte1QQwsZY71X4thM++N0Hseo\"",
		"mtime": "2026-12-02T03:56:07.729Z",
		"size": 280,
		"path": "../../static/assets/send-Ccb8HaD8.js"
	},
	"/assets/StationBoard-DRAQCENl.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1b41-Xd37zVwleWepg0lIH4xDy1GM73s\"",
		"mtime": "2026-12-02T03:56:07.706Z",
		"size": 6977,
		"path": "../../static/assets/StationBoard-DRAQCENl.js"
	},
	"/assets/store-Ci760B_G.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"e576-j5Nz4j9IsjfjTJpIt/kaXEgpHjc\"",
		"mtime": "2026-12-02T03:56:07.731Z",
		"size": 58742,
		"path": "../../static/assets/store-Ci760B_G.js"
	},
	"/assets/styles-BARKVMxf.css": {
		"type": "text/css; charset=utf-8",
		"etag": "\"15aa2-9WhhWv+3dBdUy5cDK6mPWaE6jWk\"",
		"mtime": "2026-12-02T03:56:07.735Z",
		"size": 88738,
		"path": "../../static/assets/styles-BARKVMxf.css"
	},
	"/assets/tabs-Dsj8cl2V.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1d38-ZGc12QRyJyvy2efnMaQ9qA3Lhpk\"",
		"mtime": "2026-12-02T03:56:07.731Z",
		"size": 7480,
		"path": "../../static/assets/tabs-Dsj8cl2V.js"
	},
	"/assets/triangle-alert-BInb1rZ6.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"ff-uaYdaAtGBu7rEGEJPA6Zx/Fh7GU\"",
		"mtime": "2026-12-02T03:56:07.733Z",
		"size": 255,
		"path": "../../static/assets/triangle-alert-BInb1rZ6.js"
	},
	"/assets/use-now-CfM__ojh.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"ee-VZD7UFnzVAc8LhXBq8DILNtCRtI\"",
		"mtime": "2026-12-02T03:56:07.734Z",
		"size": 238,
		"path": "../../static/assets/use-now-CfM__ojh.js"
	},
	"/assets/trash-2-t9soWcGr.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"13e-l2gI5buKHVnWGreAxPnC5Dshld0\"",
		"mtime": "2026-12-02T03:56:07.732Z",
		"size": 318,
		"path": "../../static/assets/trash-2-t9soWcGr.js"
	},
	"/assets/_authenticated-BaEMmKH3.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"5138-+YIN91Bm3nFEO7AV1hURMM9zJhY\"",
		"mtime": "2026-12-02T03:56:07.707Z",
		"size": 20792,
		"path": "../../static/assets/_authenticated-BaEMmKH3.js"
	}
};
//#endregion
//#region #nitro/virtual/public-assets-node
function readAsset(id) {
	const serverDir = dirname(fileURLToPath(globalThis.__nitro_main__));
	return promises.readFile(resolve(serverDir, public_assets_data_default[id].path));
}
//#endregion
//#region #nitro/virtual/public-assets
var publicAssetBases = {};
function isPublicAssetURL(id = "") {
	if (public_assets_data_default[id]) return true;
	for (const base in publicAssetBases) if (id.startsWith(base)) return true;
	return false;
}
function getAsset(id) {
	return public_assets_data_default[id];
}
//#endregion
//#region node_modules/nitro/dist/runtime/internal/static.mjs
var METHODS = /* @__PURE__ */ new Set(["HEAD", "GET"]);
var EncodingMap = {
	gzip: ".gz",
	br: ".br",
	zstd: ".zst"
};
var static_default = defineHandler((event) => {
	if (event.req.method && !METHODS.has(event.req.method)) return;
	let id = decodePath(withLeadingSlash(withoutTrailingSlash(event.url.pathname)));
	let asset;
	const encodings = [...(event.req.headers.get("accept-encoding") || "").split(",").map((e) => EncodingMap[e.trim()]).filter(Boolean).sort(), ""];
	for (const encoding of encodings) for (const _id of [id + encoding, joinURL(id, "index.html" + encoding)]) {
		const _asset = getAsset(_id);
		if (_asset) {
			asset = _asset;
			id = _id;
			break;
		}
	}
	if (!asset) {
		if (isPublicAssetURL(id)) {
			event.res.headers.delete("Cache-Control");
			throw new HTTPError({ status: 404 });
		}
		return;
	}
	if (encodings.length > 1) event.res.headers.append("Vary", "Accept-Encoding");
	if (event.req.headers.get("if-none-match") === asset.etag) {
		event.res.status = 304;
		event.res.statusText = "Not Modified";
		return "";
	}
	const ifModifiedSinceH = event.req.headers.get("if-modified-since");
	const mtimeDate = new Date(asset.mtime);
	if (ifModifiedSinceH && asset.mtime && new Date(ifModifiedSinceH) >= mtimeDate) {
		event.res.status = 304;
		event.res.statusText = "Not Modified";
		return "";
	}
	if (asset.type) event.res.headers.set("Content-Type", asset.type);
	if (asset.etag && !event.res.headers.has("ETag")) event.res.headers.set("ETag", asset.etag);
	if (asset.mtime && !event.res.headers.has("Last-Modified")) event.res.headers.set("Last-Modified", mtimeDate.toUTCString());
	if (asset.encoding && !event.res.headers.has("Content-Encoding")) event.res.headers.set("Content-Encoding", asset.encoding);
	if (asset.size > 0 && !event.res.headers.has("Content-Length")) event.res.headers.set("Content-Length", asset.size.toString());
	return readAsset(id);
});
//#endregion
//#region #nitro/virtual/routing
var findRouteRules = /* @__PURE__ */ (() => {
	const $0 = [{
		name: "headers",
		route: "/assets/**",
		handler: headers,
		options: { "cache-control": "public, max-age=31536000, immutable" }
	}];
	return (m, p) => {
		let r = [];
		if (p.charCodeAt(p.length - 1) === 47) p = p.slice(0, -1) || "/";
		let s = p.split("/");
		if (s.length > 1) {
			if (s[1] === "assets") r.unshift({
				data: $0,
				params: { "_": s.slice(2).join("/") }
			});
		}
		return r;
	};
})();
var _lazy_QR4hSx = defineLazyEventHandler(() => import("./_chunks/ssr-renderer.mjs"));
var findRoute = /* @__PURE__ */ (() => {
	const data = {
		route: "/**",
		handler: _lazy_QR4hSx
	};
	return ((_m, p) => {
		return {
			data,
			params: { "_": p.slice(1) }
		};
	});
})();
var globalMiddleware = [toEventHandler(static_default)].filter(Boolean);
//#endregion
//#region node_modules/nitro/dist/runtime/internal/error/prod.mjs
var errorHandler = (error, event) => {
	const res = defaultHandler(error, event);
	return new NodeResponse(typeof res.body === "string" ? res.body : JSON.stringify(res.body, null, 2), res);
};
function defaultHandler(error, event) {
	const unhandled = error.unhandled ?? !HTTPError.isError(error);
	const { status = 500, statusText = "" } = unhandled ? {} : error;
	if (status === 404) {
		const url = event.url || new URL(event.req.url);
		const baseURL = "/";
		if (/^\/[^/]/.test(baseURL) && !url.pathname.startsWith(baseURL)) return {
			status: 302,
			headers: new Headers({ location: `${baseURL}${url.pathname.slice(1)}${url.search}` })
		};
	}
	const headers = new Headers(unhandled ? {} : error.headers);
	headers.set("content-type", "application/json; charset=utf-8");
	return {
		status,
		statusText,
		headers,
		body: {
			error: true,
			...unhandled ? {
				status,
				unhandled: true
			} : typeof error.toJSON === "function" ? error.toJSON() : {
				status,
				statusText,
				message: error.message
			}
		}
	};
}
//#endregion
//#region #nitro/virtual/error-handler
var errorHandlers = [errorHandler];
async function error_handler_default(error, event) {
	for (const handler of errorHandlers) try {
		const response = await handler(error, event, { defaultHandler });
		if (response) return response;
	} catch (error) {
		console.error(error);
	}
}
//#endregion
//#region #nitro/virtual/app
function createNitroApp() {
	const captureError = (error, errorCtx) => {
		if (errorCtx?.event) {
			const errors = errorCtx.event.req.context?.nitro?.errors;
			if (errors) errors.push({
				error,
				context: errorCtx
			});
		}
	};
	const h3App = createH3App({ onError(error, event) {
		return error_handler_default(error, event);
	} });
	let appHandler = (req) => {
		req.context ||= {};
		req.context.nitro = req.context.nitro || { errors: [] };
		return h3App.fetch(req);
	};
	return {
		fetch: appHandler,
		h3: h3App,
		hooks: void 0,
		captureError
	};
}
function createH3App(config) {
	const h3App = new H3Core(config);
	h3App["~findRoute"] = (event) => findRoute(event.req.method, event.url.pathname);
	h3App["~middleware"].push(...globalMiddleware);
	h3App["~getMiddleware"] = (event, route) => {
		const pathname = event.url.pathname;
		const method = event.req.method;
		const middleware = [];
		const routeRules = getRouteRules(method, pathname);
		event.context.routeRules = routeRules?.routeRules;
		if (routeRules?.routeRuleMiddleware.length) middleware.push(...routeRules.routeRuleMiddleware);
		middleware.push(...h3App["~middleware"]);
		if (route?.data?.middleware?.length) middleware.push(...route.data.middleware);
		return middleware;
	};
	return h3App;
}
//#endregion
//#region node_modules/nitro/dist/runtime/internal/app.mjs
var APP_ID = "default";
function useNitroApp() {
	let instance = useNitroApp._instance;
	if (instance) return instance;
	instance = useNitroApp._instance = createNitroApp();
	globalThis.__nitro__ = globalThis.__nitro__ || {};
	globalThis.__nitro__[APP_ID] = instance;
	return instance;
}
function getRouteRules(method, pathname) {
	const m = findRouteRules(method, pathname);
	if (!m?.length) return { routeRuleMiddleware: [] };
	const routeRules = {};
	for (const layer of m) for (const rule of layer.data) {
		const currentRule = routeRules[rule.name];
		if (currentRule) {
			if (rule.options === false) {
				delete routeRules[rule.name];
				continue;
			}
			if (typeof currentRule.options === "object" && typeof rule.options === "object") currentRule.options = {
				...currentRule.options,
				...rule.options
			};
			else currentRule.options = rule.options;
			currentRule.route = rule.route;
			currentRule.params = {
				...currentRule.params,
				...layer.params
			};
		} else if (rule.options !== false) routeRules[rule.name] = {
			...rule,
			params: layer.params
		};
	}
	const middleware = [];
	const orderedRules = Object.values(routeRules).sort((a, b) => (a.handler?.order || 0) - (b.handler?.order || 0));
	for (const rule of orderedRules) {
		if (rule.options === false || !rule.handler) continue;
		middleware.push(rule.handler(rule));
	}
	return {
		routeRules,
		routeRuleMiddleware: middleware
	};
}
//#endregion
//#region node_modules/nitro/dist/presets/aws-amplify/runtime/aws-amplify.mjs
var nitroApp = useNitroApp();
new Server(toNodeHandler(nitroApp.fetch)).listen(3e3, (err) => {
	if (err) console.error(err);
	else console.log(`Listening on http://localhost:3000 (AWS Amplify Hosting)`);
});
//#endregion
export {};
