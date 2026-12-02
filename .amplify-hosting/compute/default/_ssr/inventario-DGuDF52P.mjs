import { r as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { M as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { C as stockLevel, E as useDomain, S as staffName, a as clock, c as dispatch, g as round2, h as recipeCost, o as cn, p as money, w as stockOf } from "./store--fQOkvEe.mjs";
import { t as Button } from "./button-OFGg0TVo.mjs";
import { a as TriangleAlert, c as Send, m as PackagePlus, o as Trash2 } from "../_libs/lucide-react.mjs";
import { a as DialogTitle, i as DialogHeader, n as DialogContent, r as DialogDescription, t as Dialog } from "./dialog-C5iSlMg8.mjs";
import { t as Label } from "./label-Dne-7Ls_.mjs";
import { a as SelectValue, i as SelectTrigger, n as SelectContent, r as SelectItem, t as Select } from "./select-BLDvKdCP.mjs";
import { t as Input } from "./input-CWkm8BpH.mjs";
import { i as TabsTrigger, n as TabsContent, r as TabsList, t as Tabs } from "./tabs-B0nsWvTM.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/inventario-DGuDF52P.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var LEVEL = {
	OK: {
		label: "En orden",
		cls: "bg-success/15 text-foreground"
	},
	BAJO: {
		label: "Bajo mínimo",
		cls: "bg-warning text-warning-foreground"
	},
	CRITICO: {
		label: "Crítico",
		cls: "bg-crimson text-crimson-foreground"
	}
};
var REASONS = {
	DESPERDICIO: "Desperdicio",
	ROTURA: "Rotura",
	CADUCIDAD: "Caducidad"
};
var qty = (n) => n.toLocaleString("es-MX", { maximumFractionDigits: 1 });
var positive = (v) => {
	const n = Number.parseFloat(v);
	return Number.isFinite(n) && n > 0 ? n : 0;
};
function InventoryScreen() {
	const ingredients = useDomain((d) => d.ingredients);
	const menu = useDomain((d) => d.menu);
	const waste = useDomain((d) => d.waste);
	const pos = useDomain((d) => d.purchaseOrders);
	const staff = useDomain((d) => d.staff);
	const [wasting, setWasting] = (0, import_react.useState)(null);
	const [receiving, setReceiving] = (0, import_react.useState)(null);
	const low = ingredients.filter((i) => stockLevel(i) !== "OK");
	const name = (id) => ingredients.find((i) => i.id === id)?.name ?? id;
	const th = "px-3 py-2 text-left font-medium text-muted-foreground";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-end justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-2xl font-bold",
					children: "Inventario"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted-foreground",
					children: "El stock baja solo cuando una comanda llega a cocina o barra."
				})] }), low.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "flex items-center gap-2 rounded-lg border border-warning bg-warning/20 px-3 py-2 text-sm font-medium",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "size-4" }),
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "num",
							children: low.length
						}),
						" insumos bajo mínimo"
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Tabs, {
				defaultValue: "insumos",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsList, {
						className: "h-12",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
								value: "insumos",
								className: "h-10",
								children: "Insumos"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
								value: "recetas",
								className: "h-10",
								children: "Escandallos"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
								value: "mermas",
								className: "h-10",
								children: "Mermas"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
								value: "compras",
								className: "h-10",
								children: "Compras"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
						value: "insumos",
						className: "pt-3",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "overflow-x-auto rounded-xl border bg-card",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
								className: "w-full min-w-[46rem] text-sm",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
									className: "border-b bg-muted/50",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: th,
											children: "Insumo"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: cn(th, "text-right"),
											children: "Stock"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: cn(th, "text-right"),
											children: "En compra"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: cn(th, "text-right"),
											children: "Mínimo"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: th,
											children: "Estado"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: th,
											children: "Caduca primero"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: cn(th, "text-right"),
											children: "Valor"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: th,
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "sr-only",
												children: "Acciones"
											})
										})
									] })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: ingredients.map((i) => {
									const stock = stockOf(i);
									const level = LEVEL[stockLevel(i)];
									const first = [...i.lots].sort((a, b) => a.expires.localeCompare(b.expires))[0];
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
										className: "border-b last:border-0",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "px-3 py-2 font-medium",
												children: i.name
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
												className: "num px-3 py-2 text-right",
												children: [
													qty(stock),
													" ",
													i.unit
												]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
												className: "num px-3 py-2 text-right text-muted-foreground",
												children: [
													qty(stock / i.factor),
													" ",
													i.purchaseUnit
												]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
												className: "num px-3 py-2 text-right text-muted-foreground",
												children: [
													qty(i.min),
													" ",
													i.unit
												]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "px-3 py-2",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: cn("rounded-full px-2 py-1 text-xs font-semibold", level.cls),
													children: level.label
												})
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "num px-3 py-2 text-muted-foreground",
												children: first ? `${first.expires} · ${qty(first.qty)} ${i.unit}` : "Sin lotes"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "num px-3 py-2 text-right",
												children: money(stock * i.cost)
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "px-3 py-2",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex justify-end gap-1",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
														variant: "outline",
														className: "h-10",
														onClick: () => setReceiving(i),
														children: "Recibir"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
														variant: "ghost",
														className: "h-10",
														onClick: () => setWasting(i),
														children: "Merma"
													})]
												})
											})
										]
									}, i.id);
								}) })]
							})
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
						value: "recetas",
						className: "pt-3",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "overflow-x-auto rounded-xl border bg-card",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
								className: "w-full min-w-[40rem] text-sm",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
									className: "border-b bg-muted/50",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: th,
											children: "Platillo"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: th,
											children: "Receta por porción"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: cn(th, "text-right"),
											children: "Costo"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: cn(th, "text-right"),
											children: "Precio"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: cn(th, "text-right"),
											children: "Margen"
										})
									] })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: menu.map((m) => {
									const cost = recipeCost(m, ingredients);
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
										className: "border-b last:border-0",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "px-3 py-2 font-medium",
												children: m.name
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "px-3 py-2 text-muted-foreground",
												children: m.recipe.map((r) => {
													const ing = ingredients.find((i) => i.id === r.ingredientId);
													return `${qty(r.qty)} ${ing?.unit ?? ""} ${ing?.name.toLowerCase() ?? ""}`;
												}).join(" · ")
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "num px-3 py-2 text-right",
												children: money(cost)
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "num px-3 py-2 text-right",
												children: money(m.price)
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
												className: "num px-3 py-2 text-right font-semibold",
												children: [Math.round((m.price - cost) / m.price * 100), "%"]
											})
										]
									}, m.id);
								}) })]
							})
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
						value: "mermas",
						className: "pt-3",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
							className: "divide-y rounded-xl border bg-card",
							children: [waste.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
								className: "p-6 text-center text-sm text-muted-foreground",
								children: "Sin mermas registradas."
							}), waste.map((w) => {
								const ing = ingredients.find((i) => i.id === w.ingredientId);
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: "grid grid-cols-[minmax(0,1fr)_auto] gap-3 p-3 text-sm",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "font-medium",
											children: [
												ing?.name,
												" · ",
												REASONS[w.reason]
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "truncate text-muted-foreground",
											children: [
												w.note,
												" · ",
												staffName({ staff }, w.by),
												" · ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "num",
													children: clock(w.at)
												})
											]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "num text-right",
										children: [
											qty(w.qty),
											" ",
											ing?.unit,
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-muted-foreground",
												children: money(w.qty * (ing?.cost ?? 0))
											})
										]
									})]
								}, w.id);
							})]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsContent, {
						value: "compras",
						className: "space-y-4 pt-3",
						children: [low.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 rounded-xl border bg-card p-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "min-w-0 text-sm",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-semibold",
										children: "Sugerencia de reposición:"
									}),
									" ",
									low.map((i) => i.name).join(", "),
									"."
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								className: "h-12 font-semibold",
								onClick: () => {
									dispatch({
										type: "po/create",
										supplier: "Reposición de mínimos",
										lines: low.map((i) => ({
											ingredientId: i.id,
											qty: Math.max(1, Math.ceil((i.min * 2 - stockOf(i)) / i.factor))
										}))
									});
									toast.success("Borrador de orden de compra creado");
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PackagePlus, {}), " Crear borrador"]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
							className: "space-y-3",
							children: [pos.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
								className: "rounded-xl border border-dashed p-6 text-center text-sm text-muted-foreground",
								children: "Sin órdenes de compra."
							}), pos.map((po) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "rounded-xl border bg-card p-4",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-wrap items-center justify-between gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "font-display font-bold",
											children: po.supplier
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: cn("rounded-full px-2 py-1 text-xs font-semibold", po.status === "BORRADOR" ? "bg-warning text-warning-foreground" : "bg-success/15"),
											children: po.status === "BORRADOR" ? "Borrador sin enviar" : "Enviada"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-1 text-sm text-muted-foreground",
										children: po.lines.map((l) => {
											const ing = ingredients.find((i) => i.id === l.ingredientId);
											return `${qty(l.qty)} ${ing?.purchaseUnit ?? ""} de ${name(l.ingredientId).toLowerCase()}`;
										}).join(" · ")
									}),
									po.status === "BORRADOR" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "mt-3 flex flex-wrap gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
											className: "h-12 font-semibold",
											onClick: () => {
												dispatch({
													type: "po/send",
													poId: po.id
												});
												toast.success("Orden enviada al proveedor");
											},
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, {}), " Enviar a proveedor"]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											className: "danger-zone touch inline-flex items-center gap-2 rounded-md px-3 text-sm font-semibold",
											onClick: () => dispatch({
												type: "po/discard",
												poId: po.id
											}),
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "size-4" }), " Descartar borrador"]
										})]
									})
								]
							}, po.id))]
						})]
					})
				]
			}),
			wasting && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WasteDialog, {
				ingredient: wasting,
				close: () => setWasting(null)
			}),
			receiving && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReceiveDialog, {
				ingredient: receiving,
				close: () => setReceiving(null)
			})
		]
	});
}
function WasteDialog({ ingredient, close }) {
	const [amount, setAmount] = (0, import_react.useState)("");
	const [reason, setReason] = (0, import_react.useState)("DESPERDICIO");
	const [note, setNote] = (0, import_react.useState)("");
	const value = positive(amount);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		open: true,
		onOpenChange: (o) => !o && close(),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
			className: "max-w-sm",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogTitle, { children: ["Merma de ", ingredient.name.toLowerCase()] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogDescription, { children: [
					"Hay ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "num",
						children: [
							qty(stockOf(ingredient)),
							" ",
							ingredient.unit
						]
					}),
					". Se descuenta del lote que caduca primero."
				] })] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Label, {
						htmlFor: "waste-qty",
						children: [
							"Cantidad (",
							ingredient.unit,
							")"
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						id: "waste-qty",
						inputMode: "decimal",
						className: "num h-12 text-lg",
						value: amount,
						onChange: (e) => setAmount(e.target.value)
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
						htmlFor: "waste-reason",
						children: "Motivo"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
						value: reason,
						onValueChange: (v) => setReason(v),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
							id: "waste-reason",
							className: "h-12",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: Object.keys(REASONS).map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
							value: r,
							children: REASONS[r]
						}, r)) })]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
						htmlFor: "waste-note",
						children: "Justificación"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						id: "waste-note",
						className: "h-12",
						value: note,
						onChange: (e) => setNote(e.target.value)
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					className: "h-12 font-semibold",
					disabled: value <= 0 || value > stockOf(ingredient) || !note.trim(),
					onClick: () => {
						dispatch({
							type: "inv/waste",
							ingredientId: ingredient.id,
							qty: round2(value),
							reason,
							note: note.trim()
						});
						toast.success("Merma registrada");
						close();
					},
					children: "Registrar merma"
				})
			]
		})
	});
}
function ReceiveDialog({ ingredient, close }) {
	const [amount, setAmount] = (0, import_react.useState)("");
	const [expires, setExpires] = (0, import_react.useState)("");
	const value = positive(amount);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		open: true,
		onOpenChange: (o) => !o && close(),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
			className: "max-w-sm",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogTitle, { children: ["Recibir ", ingredient.name.toLowerCase()] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogDescription, { children: [
					"1 ",
					ingredient.purchaseUnit,
					" = ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "num",
						children: [
							qty(ingredient.factor),
							" ",
							ingredient.unit
						]
					}),
					". Entra como un lote nuevo."
				] })] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Label, {
							htmlFor: "rec-qty",
							children: [
								"Cantidad (",
								ingredient.purchaseUnit,
								")"
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: "rec-qty",
							inputMode: "decimal",
							className: "num h-12 text-lg",
							value: amount,
							onChange: (e) => setAmount(e.target.value)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "num text-sm text-muted-foreground",
							children: [
								"= ",
								qty(value * ingredient.factor),
								" ",
								ingredient.unit
							]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
						htmlFor: "rec-exp",
						children: "Fecha de caducidad"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						id: "rec-exp",
						type: "date",
						className: "num h-12",
						value: expires,
						onChange: (e) => setExpires(e.target.value)
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					className: "h-12 font-semibold",
					disabled: value <= 0 || !expires,
					onClick: () => {
						dispatch({
							type: "inv/receive",
							ingredientId: ingredient.id,
							qty: value,
							expires
						});
						toast.success("Mercancía recibida");
						close();
					},
					children: "Guardar recepción"
				})
			]
		})
	});
}
var SplitComponent = InventoryScreen;
//#endregion
export { SplitComponent as component };
