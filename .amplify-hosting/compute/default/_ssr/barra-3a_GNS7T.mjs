import { r as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { x as useNavigate, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { M as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { s as useStaff } from "./session-Xua_P8F0.mjs";
import { E as useDomain, c as dispatch, m as orderTotals, p as money } from "./store--fQOkvEe.mjs";
import { t as Button } from "./button-OFGg0TVo.mjs";
import { f as Plus } from "../_libs/lucide-react.mjs";
import { a as DialogTitle, i as DialogHeader, n as DialogContent, r as DialogDescription, t as Dialog } from "./dialog-C5iSlMg8.mjs";
import { t as Label } from "./label-Dne-7Ls_.mjs";
import { t as Input } from "./input-CWkm8BpH.mjs";
import { t as StationBoard } from "./StationBoard-DXUWpnP8.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/barra-3a_GNS7T.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function BarScreen() {
	const me = useStaff();
	const navigate = useNavigate();
	const tabs = useDomain((d) => d.orders).filter((o) => o.tableId === null && o.status === "ABIERTA");
	const [open, setOpen] = (0, import_react.useState)(false);
	const [name, setName] = (0, import_react.useState)("");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-8",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StationBoard, {
				station: "BARRA",
				title: "Barra",
				actions: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					className: "h-12 font-semibold",
					onClick: () => setOpen(true),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, {}), " Nueva cuenta de barra"]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				"aria-label": "Cuentas de barra",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mb-3 text-xl font-bold",
					children: "Cuentas de barra abiertas"
				}), tabs.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-muted-foreground",
					children: "Ninguna por ahora."
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "grid gap-3 sm:grid-cols-2 xl:grid-cols-4",
					children: tabs.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/comanda/$orderId",
						params: { orderId: t.id },
						className: "flex min-h-16 items-center justify-between gap-3 rounded-xl border bg-card px-4 py-3 hover:border-primary",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "truncate font-semibold",
							children: t.label
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "num shrink-0",
							children: money(orderTotals(t).total)
						})]
					}) }, t.id))
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
				open,
				onOpenChange: setOpen,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
					className: "max-w-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, { children: "Nueva cuenta de barra" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, { children: "Se cobra en caja como cualquier otra cuenta." })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						className: "space-y-4",
						onSubmit: (e) => {
							e.preventDefault();
							if (!name.trim()) return;
							const orderId = dispatch({
								type: "tab/open",
								name: name.trim(),
								staffId: me.id
							});
							setOpen(false);
							setName("");
							navigate({
								to: "/comanda/$orderId",
								params: { orderId }
							});
						},
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "tab-name",
								children: "Nombre del cliente"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: "tab-name",
								className: "h-12",
								value: name,
								onChange: (e) => setName(e.target.value),
								autoFocus: true
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							type: "submit",
							className: "h-12 w-full font-semibold",
							disabled: !name.trim(),
							children: "Abrir cuenta"
						})]
					})]
				})
			})
		]
	});
}
var SplitComponent = BarScreen;
//#endregion
export { SplitComponent as component };
