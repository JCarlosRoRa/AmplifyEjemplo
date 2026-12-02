import { r as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { M as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { E as useDomain, S as staffName, c as dispatch, l as elapsed, o as cn, u as inPrep, y as slaLevel } from "./store--fQOkvEe.mjs";
import { t as Button } from "./button-OFGg0TVo.mjs";
import { F as Check, I as CheckCheck, R as BookOpen, S as Layers, a as TriangleAlert, b as LayoutGrid } from "../_libs/lucide-react.mjs";
import { a as DialogTitle, i as DialogHeader, n as DialogContent, r as DialogDescription, t as Dialog } from "./dialog-C5iSlMg8.mjs";
import { t as useNow } from "./use-now-gj5Z5d7i.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/StationBoard-DXUWpnP8.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var SLA = {
	EN_TIEMPO: {
		label: "En tiempo",
		head: "bg-success text-success-foreground",
		ring: "border-success"
	},
	ATENCION: {
		label: "Atención",
		head: "bg-warning text-warning-foreground",
		ring: "border-warning"
	},
	RETRASADO: {
		label: "Retrasado",
		head: "bg-crimson text-crimson-foreground",
		ring: "border-crimson"
	}
};
/** Shared live board for kitchen (KDS) and bar (BDS): oldest ticket first, SLA colour by elapsed time. */
function StationBoard({ station, title, actions }) {
	const orders = useDomain((d) => d.orders);
	const staff = useDomain((d) => d.staff);
	const menu = useDomain((d) => d.menu);
	const now = useNow();
	const [grouped, setGrouped] = (0, import_react.useState)(false);
	const [recipe, setRecipe] = (0, import_react.useState)(null);
	const tickets = orders.filter((o) => o.status === "ABIERTA").map((o) => ({
		order: o,
		items: inPrep(o, station)
	})).filter((t) => t.items.length > 0).map((t) => ({
		...t,
		since: Math.min(...t.items.map((i) => i.firedAt ?? now))
	})).sort((a, b) => a.since - b.since);
	const production = /* @__PURE__ */ new Map();
	for (const t of tickets) for (const i of t.items) if (i.status === "EN_PREPARACION") production.set(i.name, (production.get(i.name) ?? 0) + i.qty);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-3xl font-extrabold",
					children: title
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-muted-foreground",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "num text-foreground",
							children: tickets.length
						}),
						" ",
						tickets.length === 1 ? "comanda" : "comandas",
						" en preparación"
					]
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap gap-2",
					children: [actions, /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						variant: "outline",
						className: "h-12",
						"aria-pressed": grouped,
						onClick: () => setGrouped((g) => !g),
						children: [
							grouped ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutGrid, {}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Layers, {}),
							" ",
							grouped ? "Ver comandas" : "Vista de producción"
						]
					})]
				})]
			}),
			tickets.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-2xl border border-dashed py-24 text-center",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CheckCheck, { className: "mx-auto size-12 text-success" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 font-display text-2xl font-bold",
						children: "Estación al día"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-muted-foreground",
						children: "Las nuevas comandas aparecen aquí al instante."
					})
				]
			}),
			grouped ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "grid gap-3 sm:grid-cols-2 xl:grid-cols-3",
				children: [...production.entries()].sort((a, b) => b[1] - a[1]).map(([name, qty]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "flex items-center justify-between gap-4 rounded-2xl border bg-card p-5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-display text-2xl font-bold",
						children: name
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "num text-5xl font-bold text-primary",
						children: qty
					})]
				}, name))
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid items-start gap-4 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4",
				children: tickets.map(({ order, items, since }) => {
					const sla = SLA[slaLevel(now - since, station)];
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
						className: cn("overflow-hidden rounded-2xl border-2 bg-card", sla.ring),
						"aria-label": `Comanda ${order.label}`,
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
								className: cn("flex items-center justify-between gap-3 px-4 py-3", sla.head),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "truncate font-display text-2xl font-extrabold",
										children: order.label
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "truncate text-sm font-medium",
										children: [
											staffName({ staff }, order.waiterId),
											" · ",
											sla.label
										]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "num shrink-0 text-3xl font-bold",
									children: elapsed(now - since)
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "divide-y",
								children: items.map((i) => {
									const done = i.status === "HECHO";
									const spec = menu.find((m) => m.id === i.menuItemId);
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
										className: "flex items-stretch",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											"aria-pressed": done,
											onClick: () => dispatch({
												type: "item/done",
												orderId: order.id,
												itemId: i.id
											}),
											className: "flex min-h-16 flex-1 items-start gap-3 px-4 py-3 text-left hover:bg-accent",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: cn("mt-1 flex size-7 shrink-0 items-center justify-center rounded-md border-2", done ? "border-success bg-success text-success-foreground" : "border-input"),
												children: done && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "size-5" })
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "min-w-0",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: cn("block text-xl leading-tight font-semibold", done && "text-muted-foreground line-through"),
														children: [
															/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																className: "num",
																children: [i.qty, "×"]
															}),
															" ",
															i.name
														]
													}),
													i.mods.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "block text-base text-muted-foreground",
														children: i.mods.join(" · ")
													}),
													i.allergy && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "mt-1 inline-flex items-center gap-1.5 rounded-md bg-crimson px-2 py-1 text-sm font-bold text-crimson-foreground",
														children: [
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "size-4" }),
															" ",
															i.allergy
														]
													})
												]
											})]
										}), spec?.spec && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											className: "touch flex items-center justify-center border-l px-3 text-muted-foreground hover:bg-accent hover:text-foreground",
											onClick: () => setRecipe(spec),
											"aria-label": `Receta de ${i.name}`,
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { className: "size-5" })
										})]
									}, i.id);
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "p-3",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									className: "h-14 w-full text-lg font-bold",
									onClick: () => dispatch({
										type: "station/bump",
										orderId: order.id,
										station
									}),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CheckCheck, { className: "size-5!" }), " Listo para entregar"]
								})
							})
						]
					}, order.id);
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
				open: recipe !== null,
				onOpenChange: (o) => !o && setRecipe(null),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogContent, {
					className: "max-w-md",
					children: recipe?.spec && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, {
						className: "text-2xl",
						children: recipe.name
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, { children: "Ficha técnica" })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
						className: "space-y-4 text-base",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
								className: "text-sm font-semibold text-muted-foreground",
								children: "Cristalería"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: recipe.spec.glass })] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
								className: "text-sm font-semibold text-muted-foreground",
								children: "Medidas"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "num mt-1 space-y-1",
								children: recipe.spec.measures.map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: m }, m))
							}) })] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
								className: "text-sm font-semibold text-muted-foreground",
								children: "Garnitura"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: recipe.spec.garnish })] })
						]
					})] })
				})
			})
		]
	});
}
//#endregion
export { StationBoard as t };
