import { r as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { K as redirect, S as useRouter, _ as createFileRoute, d as Scripts, f as HeadContent, g as lazyRouteComponent, h as Outlet, m as createRouter, v as createRootRouteWithContext, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { M as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { o as useSession, r as guard } from "./session-Xua_P8F0.mjs";
import { t as Toaster } from "../_libs/sonner.mjs";
import { n as pageHead, t as Route$10 } from "./comanda._orderId-CSxpgrXl.mjs";
import { t as QueryClient } from "../_libs/tanstack__query-core.mjs";
import { t as QueryClientProvider } from "../_libs/tanstack__react-query.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/router-Bj9dA2ok.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var styles_default = "/assets/styles-BARKVMxf.css";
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
	const stack = error instanceof Error ? error.stack : void 0;
	window.__lovableReportRuntimeError?.({
		message: describeThrown(error),
		...stack !== void 0 && { stack },
		filename: window.location.pathname
	});
}
var MAX_SERIALIZED_LENGTH = 2e3;
function describeThrown(error) {
	if (error instanceof Response) return `Response ${error.status}${error.url ? ` at ${error.url}` : ""}`;
	if (error instanceof Error) return error.message;
	if (typeof error === "string") return error;
	const { message } = error ?? {};
	if (typeof message === "string" && message.length > 0) return message;
	try {
		return JSON.stringify(error)?.slice(0, MAX_SERIALIZED_LENGTH) ?? String(error);
	} catch {
		return String(error);
	}
}
var Toaster$1 = ({ ...props }) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toaster, {
		className: "toaster group",
		toastOptions: { classNames: {
			toast: "group toast group-[.toaster]:bg-background group-[.toaster]:text-foreground group-[.toaster]:border-border group-[.toaster]:shadow-lg",
			description: "group-[.toast]:text-muted-foreground",
			actionButton: "group-[.toast]:bg-primary group-[.toast]:text-primary-foreground",
			cancelButton: "group-[.toast]:bg-muted group-[.toast]:text-muted-foreground"
		} },
		...props
	});
};
function NotFoundComponent() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-7xl font-bold text-foreground",
					children: "404"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-4 text-xl font-semibold text-foreground",
					children: "Page not found"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "The page you're looking for doesn't exist or has been moved."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-6",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/",
						className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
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
					className: "text-xl font-semibold tracking-tight text-foreground",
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
						className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
						children: "Try again"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "/",
						className: "inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent",
						children: "Go home"
					})]
				})
			]
		})
	});
}
var Route$9 = createRootRouteWithContext()({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1"
			},
			{ title: "BrasaOS · Culinary & Hospitality ERP" },
			{
				name: "description",
				content: "BrasaOS: comedor, comandas, cocina, barra, caja e inventario del restaurante en un solo sistema."
			},
			{
				name: "author",
				content: "BrasaOS"
			},
			{
				property: "og:title",
				content: "BrasaOS · Culinary & Hospitality ERP"
			},
			{
				property: "og:description",
				content: "Comedor, comandas, cocina, barra, caja e inventario del restaurante en un solo sistema."
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				name: "twitter:card",
				content: "summary_large_image"
			}
		],
		links: [
			{
				rel: "stylesheet",
				href: styles_default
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
				href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@500;700&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap"
			},
			{
				rel: "icon",
				href: "/favicon.svg",
				type: "image/svg+xml"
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
		lang: "es-MX",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("head", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeadContent, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("body", { children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scripts, {})] })]
	});
}
function RootComponent() {
	const { queryClient } = Route$9.useRouteContext();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(QueryClientProvider, {
		client: queryClient,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toaster$1, { position: "top-center" })]
	});
}
var $$splitComponentImporter$8 = () => import("./routes-DD_izlOH.mjs");
var Route$8 = createFileRoute("/")({
	head: () => pageHead("Acceso", "Entra a BrasaOS con tu PIN o tu correo para abrir tu estación del restaurante."),
	component: lazyRouteComponent($$splitComponentImporter$8, "component")
});
var $$splitComponentImporter$7 = () => import("../_authenticated-B0sWPfz6.mjs");
var Route$7 = createFileRoute("/_authenticated")({
	beforeLoad: () => {
		if (!useSession.getState().staff) throw redirect({ to: "/" });
	},
	component: lazyRouteComponent($$splitComponentImporter$7, "component")
});
var $$splitComponentImporter$6 = () => import("./admin-BfNksZO_.mjs");
var Route$6 = createFileRoute("/_authenticated/admin")({
	beforeLoad: () => guard("/admin"),
	head: () => pageHead("Panel", "Ventas, ticket promedio, ranking de meseros, ingeniería de menú y auditoría."),
	component: lazyRouteComponent($$splitComponentImporter$6, "component")
});
var $$splitComponentImporter$5 = () => import("./barra-3a_GNS7T.mjs");
var Route$5 = createFileRoute("/_authenticated/barra")({
	beforeLoad: () => guard("/barra"),
	head: () => pageHead("Barra", "Cola de bebidas, recetas rápidas y cuentas directas de barra."),
	component: lazyRouteComponent($$splitComponentImporter$5, "component")
});
var $$splitComponentImporter$4 = () => import("./caja-BdVhDsMm.mjs");
var Route$4 = createFileRoute("/_authenticated/caja")({
	beforeLoad: () => guard("/caja"),
	head: () => pageHead("Caja", "Cobro de cuentas, propinas, descuentos autorizados y movimientos de caja."),
	component: lazyRouteComponent($$splitComponentImporter$4, "component")
});
var $$splitComponentImporter$3 = () => import("./cocina-DSttKvSO.mjs");
var Route$3 = createFileRoute("/_authenticated/cocina")({
	beforeLoad: () => guard("/cocina"),
	head: () => pageHead("Cocina", "Tablero de cocina con comandas por prioridad y semáforo de tiempos."),
	component: lazyRouteComponent($$splitComponentImporter$3, "component")
});
var $$splitComponentImporter$2 = () => import("./comedor-BkvKYBGU.mjs");
var Route$2 = createFileRoute("/_authenticated/comedor")({
	beforeLoad: () => guard("/comedor"),
	head: () => pageHead("Comedor", "Mapa de mesas en vivo por zona, con estados, mesero y tiempo de estancia."),
	component: lazyRouteComponent($$splitComponentImporter$2, "component")
});
var $$splitComponentImporter$1 = () => import("./corte-G1uZTPbL.mjs");
var Route$1 = createFileRoute("/_authenticated/corte")({
	beforeLoad: () => guard("/corte"),
	head: () => pageHead("Cierre de caja", "Corte X y Corte Z con arqueo ciego y conciliación al centavo."),
	component: lazyRouteComponent($$splitComponentImporter$1, "component")
});
var $$splitComponentImporter = () => import("./inventario-DGuDF52P.mjs");
var Route = createFileRoute("/_authenticated/inventario")({
	beforeLoad: () => guard("/inventario"),
	head: () => pageHead("Inventario", "Insumos, lotes, mermas, escandallos y órdenes de compra."),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
var IndexRoute = Route$8.update({
	id: "/",
	path: "/",
	getParentRoute: () => Route$9
});
var AuthenticatedRoute = Route$7.update({
	id: "/_authenticated",
	getParentRoute: () => Route$9
});
var AuthenticatedRouteChildren = {
	AuthenticatedAdminRoute: Route$6.update({
		id: "/admin",
		path: "/admin",
		getParentRoute: () => AuthenticatedRoute
	}),
	AuthenticatedBarraRoute: Route$5.update({
		id: "/barra",
		path: "/barra",
		getParentRoute: () => AuthenticatedRoute
	}),
	AuthenticatedCajaRoute: Route$4.update({
		id: "/caja",
		path: "/caja",
		getParentRoute: () => AuthenticatedRoute
	}),
	AuthenticatedCocinaRoute: Route$3.update({
		id: "/cocina",
		path: "/cocina",
		getParentRoute: () => AuthenticatedRoute
	}),
	AuthenticatedComedorRoute: Route$2.update({
		id: "/comedor",
		path: "/comedor",
		getParentRoute: () => AuthenticatedRoute
	}),
	AuthenticatedCorteRoute: Route$1.update({
		id: "/corte",
		path: "/corte",
		getParentRoute: () => AuthenticatedRoute
	}),
	AuthenticatedInventarioRoute: Route.update({
		id: "/inventario",
		path: "/inventario",
		getParentRoute: () => AuthenticatedRoute
	}),
	AuthenticatedComandaOrderIdRoute: Route$10.update({
		id: "/comanda/$orderId",
		path: "/comanda/$orderId",
		getParentRoute: () => AuthenticatedRoute
	})
};
var rootRouteChildren = {
	IndexRoute,
	AuthenticatedRoute: AuthenticatedRoute._addFileChildren(AuthenticatedRouteChildren)
};
var routeTree = Route$9._addFileChildren(rootRouteChildren)._addFileTypes();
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
