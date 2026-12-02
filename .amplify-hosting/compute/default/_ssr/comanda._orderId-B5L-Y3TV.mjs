import { r as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { M as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { s as useStaff } from "./session-Xua_P8F0.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { E as useDomain, T as uid, b as splitBySeat, c as dispatch, d as lineTotal, f as makeItem, g as round2, m as orderTotals, o as cn, p as money, x as splitEqual } from "./store--fQOkvEe.mjs";
import { t as Button } from "./button-OFGg0TVo.mjs";
import { B as BellRing, T as Flame, U as ArrowLeft, a as TriangleAlert, c as Send, l as Search, o as Trash2, u as Receipt } from "../_libs/lucide-react.mjs";
import { t as Checkbox } from "./checkbox-6tk8M60A.mjs";
import { a as DialogTitle, i as DialogHeader, n as DialogContent, r as DialogDescription, t as Dialog } from "./dialog-C5iSlMg8.mjs";
import { t as Label } from "./label-Dne-7Ls_.mjs";
import { t as Input } from "./input-CWkm8BpH.mjs";
import { t as Route } from "./comanda._orderId-CSxpgrXl.mjs";
import { i as TabsTrigger, n as TabsContent, r as TabsList, t as Tabs } from "./tabs-B0nsWvTM.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/comanda._orderId-B5L-Y3TV.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var COURSE_LABEL = [
	"Bebidas",
	"1er tiempo · Entradas",
	"2do tiempo · Fuertes",
	"3er tiempo · Postres"
];
var ITEM_STATUS = {
	BORRADOR: {
		label: "Sin enviar",
		cls: "border-dashed border-input text-muted-foreground"
	},
	RETENIDO: {
		label: "En espera",
		cls: "border-input bg-muted text-foreground"
	},
	EN_PREPARACION: {
		label: "Preparando",
		cls: "border-warning bg-warning/25 text-foreground"
	},
	HECHO: {
		label: "Preparando",
		cls: "border-warning bg-warning/25 text-foreground"
	},
	LISTO: {
		label: "Listo",
		cls: "border-crimson bg-crimson text-crimson-foreground"
	},
	ENTREGADO: {
		label: "Entregado",
		cls: "border-success/60 bg-success/10 text-foreground"
	}
};
var DONENESS = [
	"Rojo",
	"Término medio",
	"Tres cuartos",
	"Bien cocido"
];
function OrderScreen({ orderId }) {
	const me = useStaff();
	const order = useDomain((d) => d.orders.find((o) => o.id === orderId));
	const menu = useDomain((d) => d.menu);
	const [query, setQuery] = (0, import_react.useState)("");
	const [category, setCategory] = (0, import_react.useState)("Todo");
	const [seat, setSeat] = (0, import_react.useState)(1);
	const [view, setView] = (0, import_react.useState)("menu");
	const [editing, setEditing] = (0, import_react.useState)(null);
	const [splitting, setSplitting] = (0, import_react.useState)(false);
	const back = me.role === "BARMAN" ? "/barra" : "/comedor";
	const categories = (0, import_react.useMemo)(() => ["Todo", ...new Set(menu.map((m) => m.category))], [menu]);
	const results = menu.filter((m) => (category === "Todo" || m.category === category) && m.name.toLowerCase().includes(query.trim().toLowerCase()));
	if (!order) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-md py-16 text-center",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
			className: "text-xl font-bold",
			children: "Esta comanda ya no está disponible"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
			asChild: true,
			className: "mt-4 h-12",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: back,
				children: "Volver"
			})
		})]
	});
	const open = order.status === "ABIERTA";
	const drafts = order.items.filter((i) => i.status === "BORRADOR");
	const held = order.items.filter((i) => i.status === "RETENIDO");
	const ready = order.items.filter((i) => i.status === "LISTO");
	const nextCourse = held.length ? Math.min(...held.map((i) => i.course)) : null;
	const totals = orderTotals(order);
	const draftTotal = round2(drafts.reduce((s, i) => s + lineTotal(i), 0));
	const add = (m, extra = {}) => {
		dispatch({
			type: "order/addItem",
			orderId,
			item: makeItem(m, uid(), Math.min(seat, order.guests), extra)
		});
		toast(`${m.name} · asiento ${Math.min(seat, order.guests)}`, { duration: 1200 });
	};
	const chip = "touch shrink-0 rounded-full border px-4 text-sm font-medium transition-colors";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-6xl",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mb-4 grid grid-cols-[auto_minmax(0,1fr)] items-center gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: back,
					className: "touch inline-flex items-center justify-center rounded-lg border bg-card hover:bg-accent",
					"aria-label": "Volver",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "size-5" })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-w-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "truncate text-2xl font-bold",
						children: order.label
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-sm text-muted-foreground",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "num",
								children: order.guests
							}),
							" ",
							order.guests === 1 ? "comensal" : "comensales",
							!open && ` · ${order.status === "PAGADA" ? "Cuenta pagada" : "Cuenta anulada"}`
						]
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mb-3 grid grid-cols-2 gap-2 lg:hidden",
				children: ["menu", "ticket"].map((v) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					"aria-pressed": view === v,
					onClick: () => setView(v),
					className: cn("touch rounded-lg border text-sm font-semibold", view === v ? "border-foreground bg-foreground text-background" : "bg-card"),
					children: v === "menu" ? "Menú" : `Comanda (${order.items.length})`
				}, v))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-5 lg:grid-cols-[minmax(0,1fr)_24rem]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: cn("space-y-3", view !== "menu" && "hidden lg:block"),
					"aria-label": "Menú",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "pointer-events-none absolute top-1/2 left-3 size-5 -translate-y-1/2 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								value: query,
								onChange: (e) => setQuery(e.target.value),
								placeholder: "Buscar platillo o bebida",
								"aria-label": "Buscar en el menú",
								className: "h-12 pl-10 text-base"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex gap-2 overflow-x-auto pb-1",
							children: categories.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								"aria-pressed": category === c,
								onClick: () => setCategory(c),
								className: cn(chip, category === c ? "border-primary bg-primary text-primary-foreground" : "bg-card hover:bg-accent"),
								children: c
							}, c))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2 overflow-x-auto pb-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "shrink-0 text-sm text-muted-foreground",
								children: "Asiento"
							}), Array.from({ length: order.guests }, (_, i) => i + 1).map((n) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								"aria-pressed": seat === n,
								"aria-label": `Asiento ${n}`,
								onClick: () => setSeat(n),
								className: cn("touch num shrink-0 rounded-lg border font-bold", seat === n ? "border-foreground bg-foreground text-background" : "bg-card"),
								children: n
							}, n))]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-2 gap-2 sm:grid-cols-3",
							children: [results.map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								disabled: !open,
								onClick: () => m.station === "COCINA" ? setEditing(m) : add(m),
								className: "flex min-h-20 flex-col justify-between rounded-xl border bg-card p-3 text-left transition-colors hover:border-primary hover:bg-accent disabled:opacity-50",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-sm leading-tight font-semibold",
									children: m.name
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "num mt-2 text-sm text-muted-foreground",
									children: money(m.price)
								})]
							}, m.id)), results.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "col-span-full py-8 text-center text-sm text-muted-foreground",
								children: [
									"Nada coincide con “",
									query,
									"”."
								]
							})]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: cn("rounded-xl border bg-card lg:sticky lg:top-20 lg:self-start", view !== "ticket" && "hidden lg:block"),
					"aria-label": "Comanda",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "max-h-[55vh] overflow-auto p-4",
						children: [order.items.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "py-10 text-center text-sm text-muted-foreground",
							children: "Toca un platillo para empezar la comanda."
						}), [
							0,
							1,
							2,
							3
						].map((course) => {
							const items = order.items.filter((i) => i.course === course);
							if (items.length === 0) return null;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mb-4 last:mb-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mb-2 text-xs font-semibold tracking-wide text-muted-foreground uppercase",
									children: COURSE_LABEL[course]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
									className: "space-y-2",
									children: items.map((i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
										className: "grid grid-cols-[minmax(0,1fr)_auto] gap-2 text-sm",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "min-w-0",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
													className: "font-medium",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
															className: "num text-muted-foreground",
															children: ["A", i.seat]
														}),
														" ",
														i.name
													]
												}),
												i.mods.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-xs text-muted-foreground",
													children: i.mods.join(" · ")
												}),
												i.allergy && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
													className: "mt-0.5 inline-flex items-center gap-1 rounded bg-crimson px-1.5 py-0.5 text-xs font-semibold text-crimson-foreground",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "size-3" }),
														" ",
														i.allergy
													]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: cn("mt-1 inline-block rounded-full border px-2 py-0.5 text-[11px] font-medium", ITEM_STATUS[i.status].cls),
													children: ITEM_STATUS[i.status].label
												})
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-start gap-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "num pt-0.5",
												children: money(lineTotal(i))
											}), i.status === "BORRADOR" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												className: "rounded-md p-1.5 text-danger hover:bg-danger-surface",
												onClick: () => dispatch({
													type: "order/removeItem",
													orderId,
													itemId: i.id
												}),
												"aria-label": `Quitar ${i.name}`,
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "size-4" })
											})]
										})]
									}, i.id))
								})]
							}, course);
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2 border-t p-4",
						children: [
							order.discountPct > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "flex justify-between text-sm text-muted-foreground",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
									"Descuento ",
									order.discountPct,
									"%"
								] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "num",
									children: ["−", money(totals.discount)]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "flex items-baseline justify-between",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-sm text-muted-foreground",
									children: "Total enviado"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "num text-2xl font-bold",
									children: money(totals.total)
								})]
							}),
							open && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									className: "h-12 w-full text-base font-semibold",
									disabled: drafts.length === 0,
									onClick: () => {
										dispatch({
											type: "order/send",
											orderId
										});
										toast.success("Comanda enviada a cocina y barra");
									},
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, {}),
										" Enviar comanda",
										drafts.length > 0 && ` (${drafts.length} · ${money(draftTotal)})`
									]
								}),
								nextCourse !== null && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									variant: "secondary",
									className: "h-12 w-full border",
									onClick: () => dispatch({
										type: "order/fireNext",
										orderId
									}),
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flame, {}),
										" Marchar ",
										COURSE_LABEL[nextCourse]?.split(" · ")[1]?.toLowerCase()
									]
								}),
								ready.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									variant: "secondary",
									className: "h-12 w-full border",
									onClick: () => dispatch({
										type: "order/deliver",
										orderId
									}),
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BellRing, {}),
										" Entregar ",
										ready.length,
										" ",
										ready.length === 1 ? "listo" : "listos"
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									variant: "outline",
									className: "h-12 w-full",
									disabled: totals.subtotal === 0,
									onClick: () => setSplitting(true),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Receipt, {}), " Cuenta y división"]
								})
							] })
						]
					})]
				})]
			}),
			editing && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ItemDialog, {
				item: editing,
				seat: Math.min(seat, order.guests),
				close: () => setEditing(null),
				onAdd: (extra) => add(editing, extra)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SplitDialog, {
				order,
				open: splitting,
				onOpenChange: setSplitting
			})
		]
	});
}
function ItemDialog({ item, seat, close, onAdd }) {
	const [doneness, setDoneness] = (0, import_react.useState)("Término medio");
	const [without, setWithout] = (0, import_react.useState)([]);
	const [extras, setExtras] = (0, import_react.useState)([]);
	const [allergy, setAllergy] = (0, import_react.useState)("");
	const [qty, setQty] = (0, import_react.useState)(1);
	const toggle = (list, v) => list.includes(v) ? list.filter((x) => x !== v) : [...list, v];
	const extrasTotal = item.extras.filter((e) => extras.includes(e.name)).reduce((s, e) => s + e.price, 0);
	const pill = "touch rounded-lg border px-3 text-sm font-medium";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		open: true,
		onOpenChange: (o) => !o && close(),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
			className: "max-h-[90vh] max-w-md overflow-auto",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, {
				className: "text-xl",
				children: item.name
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogDescription, { children: [
				"Asiento ",
				seat,
				" · ",
				COURSE_LABEL[item.course]
			] })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-4",
				children: [
					item.doneness && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("legend", {
						className: "mb-2 text-sm font-semibold",
						children: "Término de cocción"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid grid-cols-2 gap-2",
						children: DONENESS.map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							"aria-pressed": doneness === d,
							onClick: () => setDoneness(d),
							className: cn(pill, doneness === d ? "border-primary bg-primary text-primary-foreground" : "bg-card"),
							children: d
						}, d))
					})] }),
					item.removable.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("legend", {
						className: "mb-2 text-sm font-semibold",
						children: "Sin ingredientes"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex flex-wrap gap-2",
						children: item.removable.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							"aria-pressed": without.includes(r),
							onClick: () => setWithout((l) => toggle(l, r)),
							className: cn(pill, without.includes(r) ? "border-foreground bg-foreground text-background" : "bg-card"),
							children: ["Sin ", r]
						}, r))
					})] }),
					item.extras.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", {
						className: "space-y-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("legend", {
							className: "mb-2 text-sm font-semibold",
							children: "Extras con cargo"
						}), item.extras.map((e) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "touch flex items-center justify-between gap-3 rounded-lg border px-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "flex items-center gap-3 text-sm",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
										className: "size-5",
										checked: extras.includes(e.name),
										onCheckedChange: () => setExtras((l) => toggle(l, e.name))
									}),
									" ",
									e.name
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "num text-sm text-muted-foreground",
								children: ["+", money(e.price)]
							})]
						}, e.name))]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Label, {
							htmlFor: "allergy",
							className: "flex items-center gap-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "size-4 text-crimson" }), " Alergia del comensal"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: "allergy",
							className: "h-12",
							placeholder: "Ej. nueces, mariscos, gluten",
							value: allergy,
							onChange: (e) => setAllergy(e.target.value)
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-sm font-semibold",
							children: "Cantidad"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									className: pill,
									onClick: () => setQty((q) => Math.max(1, q - 1)),
									"aria-label": "Menos",
									children: "−"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "num w-6 text-center text-lg font-bold",
									children: qty
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									className: pill,
									onClick: () => setQty((q) => q + 1),
									"aria-label": "Más",
									children: "+"
								})
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						className: "h-12 w-full text-base font-semibold",
						onClick: () => {
							onAdd({
								qty,
								extrasTotal,
								mods: [
									...item.doneness ? [doneness] : [],
									...without.map((w) => `Sin ${w}`),
									...extras.map((e) => `Extra ${e.toLowerCase()}`)
								],
								allergy: allergy.trim() ? `Alergia: ${allergy.trim()}` : null
							});
							close();
						},
						children: ["Agregar · ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "num",
							children: money((item.price + extrasTotal) * qty)
						})]
					})
				]
			})]
		})
	});
}
function SplitDialog({ order, open, onOpenChange }) {
	const totals = orderTotals(order);
	const [parts, setParts] = (0, import_react.useState)(Math.max(2, order.guests));
	const [picked, setPicked] = (0, import_react.useState)([]);
	const items = order.items.filter((i) => i.status !== "BORRADOR");
	const factor = 1 - order.discountPct / 100;
	const pickedTotal = round2(items.filter((i) => picked.includes(i.id)).reduce((s, i) => s + lineTotal(i), 0) * factor);
	const row = "flex items-center justify-between rounded-lg border px-3 py-2.5 text-sm";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		open,
		onOpenChange,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
			className: "max-h-[90vh] max-w-md overflow-auto",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogTitle, {
					className: "text-xl",
					children: ["Cuenta de ", order.label]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogDescription, { children: [
					"Total ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "num font-semibold text-foreground",
						children: money(totals.total)
					}),
					". Elige cómo dividirla."
				] })] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Tabs, {
					defaultValue: "asiento",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsList, {
							className: "grid h-12 w-full grid-cols-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
									value: "asiento",
									className: "h-10",
									children: "Por asiento"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
									value: "iguales",
									className: "h-10",
									children: "Partes iguales"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
									value: "articulos",
									className: "h-10",
									children: "Por artículos"
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
							value: "asiento",
							className: "space-y-2 pt-3",
							children: splitBySeat(order).map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: row,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Asiento ", s.seat] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "num font-semibold",
									children: money(s.amount)
								})]
							}, s.seat))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsContent, {
							value: "iguales",
							className: "space-y-3 pt-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-sm font-semibold",
									children: "Personas"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-3",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											className: "touch rounded-lg border",
											onClick: () => setParts((p) => Math.max(2, p - 1)),
											"aria-label": "Menos personas",
											children: "−"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "num w-6 text-center text-lg font-bold",
											children: parts
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											className: "touch rounded-lg border",
											onClick: () => setParts((p) => p + 1),
											"aria-label": "Más personas",
											children: "+"
										})
									]
								})]
							}), splitEqual(totals.total, parts).map((amount, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: row,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Persona ", i + 1] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "num font-semibold",
									children: money(amount)
								})]
							}, i))]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsContent, {
							value: "articulos",
							className: "space-y-2 pt-3",
							children: [
								items.map((i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: cn(row, "touch cursor-pointer gap-3"),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "flex min-w-0 items-center gap-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
											className: "size-5",
											checked: picked.includes(i.id),
											onCheckedChange: () => setPicked((l) => l.includes(i.id) ? l.filter((x) => x !== i.id) : [...l, i.id])
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "truncate",
											children: i.name
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "num",
										children: money(lineTotal(i))
									})]
								}, i.id)),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: cn(row, "bg-muted font-semibold"),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Seleccionado" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "num",
										children: money(pickedTotal)
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: row,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Resto de la cuenta" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "num",
										children: money(round2(totals.total - pickedTotal))
									})]
								})
							]
						})
					]
				}),
				order.tableId && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					className: "h-12 w-full text-base font-semibold",
					onClick: () => {
						dispatch({
							type: "order/requestBill",
							orderId: order.id
						});
						onOpenChange(false);
						toast.success("Cuenta solicitada a caja");
					},
					children: "Pedir la cuenta a caja"
				})
			]
		})
	});
}
function OrderPage() {
	const { orderId } = Route.useParams();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(OrderScreen, { orderId });
}
//#endregion
export { OrderPage as component };
