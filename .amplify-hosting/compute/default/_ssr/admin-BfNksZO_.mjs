import { M as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { C as stockLevel, E as useDomain, S as staffName, a as clock, g as round2, h as recipeCost, m as orderTotals, o as cn, p as money } from "./store--fQOkvEe.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/admin-BfNksZO_.js
var import_jsx_runtime = require_jsx_runtime();
var AUDIT_LABEL = {
	DESCUENTO: "Descuento",
	ANULACION: "Anulación",
	CIERRE_CAJA: "Cierre de caja",
	SESION: "Sesión",
	CAJA: "Caja"
};
var CLASS_STYLE = {
	Estrella: "bg-success/15",
	Popular: "bg-info/15",
	Enigma: "bg-warning text-warning-foreground",
	Rezagado: "bg-muted text-muted-foreground"
};
function AdminScreen() {
	const d = useDomain();
	const paid = d.orders.filter((o) => o.status === "PAGADA");
	const net = round2(paid.reduce((s, o) => s + orderTotals(o).total, 0));
	const tips = round2(paid.reduce((s, o) => s + o.tip, 0));
	const tableTurns = paid.filter((o) => o.tableId).length;
	const openShifts = d.shifts.filter((s) => s.status === "ABIERTO").length;
	const critical = d.ingredients.filter((i) => stockLevel(i) === "CRITICO").length;
	const ranking = d.staff.filter((s) => s.role === "MESERO").map((s) => {
		const mine = paid.filter((o) => o.waiterId === s.id);
		return {
			name: s.name,
			total: round2(mine.reduce((a, o) => a + orderTotals(o).total, 0)),
			count: mine.length
		};
	}).sort((a, b) => b.total - a.total);
	const top = Math.max(1, ...ranking.map((r) => r.total));
	const sold = /* @__PURE__ */ new Map();
	for (const o of paid) for (const i of o.items) sold.set(i.menuItemId, (sold.get(i.menuItemId) ?? 0) + i.qty);
	const engineering = d.menu.map((m) => ({
		item: m,
		qty: sold.get(m.id) ?? 0,
		margin: round2(m.price - recipeCost(m, d.ingredients))
	}));
	const avgQty = engineering.reduce((s, e) => s + e.qty, 0) / Math.max(1, engineering.length);
	const avgMargin = engineering.reduce((s, e) => s + e.margin, 0) / Math.max(1, engineering.length);
	const classify = (qty, margin) => qty >= avgQty ? margin >= avgMargin ? "Estrella" : "Popular" : margin >= avgMargin ? "Enigma" : "Rezagado";
	engineering.sort((a, b) => b.qty * b.margin - a.qty * a.margin);
	const kpis = [
		{
			label: "Ventas netas",
			value: money(net)
		},
		{
			label: "Ticket promedio",
			value: money(paid.length ? net / paid.length : 0)
		},
		{
			label: "Rotación de mesas",
			value: (tableTurns / Math.max(1, d.tables.length)).toFixed(2)
		},
		{
			label: "Propinas",
			value: money(tips)
		},
		{
			label: "Cajas abiertas",
			value: String(openShifts)
		},
		{
			label: "Insumos críticos",
			value: String(critical)
		}
	];
	const th = "px-3 py-2 text-left font-medium text-muted-foreground";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-2xl font-bold",
				children: "Panel del día"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted-foreground",
				children: "Se actualiza con cada comanda, cobro y movimiento."
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dl", {
				className: "grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-6",
				children: kpis.map((k) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-xl border bg-card p-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
						className: "text-xs text-muted-foreground",
						children: k.label
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
						className: "num mt-1 text-2xl font-bold",
						children: k.value
					})]
				}, k.label))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-5 xl:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "rounded-xl border bg-card p-5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-lg font-bold",
						children: "Ventas por mesero"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mt-4 space-y-4",
						children: ranking.map((r, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "flex justify-between gap-3 text-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "truncate font-medium",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "num text-muted-foreground",
										children: [i + 1, "."]
									}),
									" ",
									r.name
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "num shrink-0",
								children: [
									money(r.total),
									" · ",
									r.count,
									" ",
									r.count === 1 ? "cuenta" : "cuentas"
								]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-1.5 h-2.5 rounded-full bg-muted",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "h-full rounded-full bg-primary",
								style: { width: `${r.total / top * 100}%` }
							})
						})] }, r.name))
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "rounded-xl border bg-card p-5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-lg font-bold",
							children: "Ingeniería de menú"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-muted-foreground",
							children: "Margen por porción frente a popularidad."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-3 max-h-80 overflow-auto",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
								className: "w-full min-w-[30rem] text-sm",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
									className: "sticky top-0 border-b bg-card",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: th,
											children: "Platillo"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: cn(th, "text-right"),
											children: "Vendidos"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: cn(th, "text-right"),
											children: "Margen"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: th,
											children: "Clase"
										})
									] })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: engineering.map((e) => {
									const cls = classify(e.qty, e.margin);
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
										className: "border-b last:border-0",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "px-3 py-2 font-medium",
												children: e.item.name
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "num px-3 py-2 text-right",
												children: e.qty
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "num px-3 py-2 text-right",
												children: money(e.margin)
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "px-3 py-2",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: cn("rounded-full px-2 py-1 text-xs font-semibold", CLASS_STYLE[cls]),
													children: cls
												})
											})
										]
									}, e.item.id);
								}) })]
							})
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "rounded-xl border bg-card p-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-lg font-bold",
						children: "Bitácora de auditoría"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted-foreground",
						children: "Solo se agregan registros; nadie puede editarlos ni borrarlos."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mt-3 max-h-96 divide-y overflow-auto",
						children: d.audit.map((a) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "grid grid-cols-[6rem_7.5rem_minmax(0,1fr)] gap-3 py-2.5 text-sm",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "num text-muted-foreground",
									children: clock(a.at)
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-semibold",
									children: AUDIT_LABEL[a.kind]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "min-w-0",
									children: [
										a.detail,
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-muted-foreground",
											children: ["· ", staffName(d, a.by)]
										})
									]
								})
							]
						}, a.id))
					})
				]
			})
		]
	});
}
var SplitComponent = AdminScreen;
//#endregion
export { SplitComponent as component };
