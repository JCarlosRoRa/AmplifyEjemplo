import { r as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { x as useNavigate, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { M as require_jsx_runtime, d as DialogContent, f as DialogDescription, h as DialogTitle, l as Dialog, m as DialogPortal, p as DialogOverlay, u as DialogClose } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { n as canAccess, s as useStaff } from "./session-Xua_P8F0.mjs";
import { t as cva } from "../_libs/class-variance-authority+clsx.mjs";
import { E as useDomain, S as staffName, c as dispatch, l as elapsed, o as cn } from "./store--fQOkvEe.mjs";
import { t as Button } from "./button-OFGg0TVo.mjs";
import { A as Clock, B as BellRing, f as Plus, h as Minus, i as Users, t as X } from "../_libs/lucide-react.mjs";
import { t as Label } from "./label-Dne-7Ls_.mjs";
import { a as SelectValue, i as SelectTrigger, n as SelectContent, r as SelectItem, t as Select } from "./select-BLDvKdCP.mjs";
import { t as useNow } from "./use-now-gj5Z5d7i.mjs";
import { t as Input } from "./input-CWkm8BpH.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/comedor-BkvKYBGU.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var Sheet = Dialog;
var SheetPortal = DialogPortal;
var SheetOverlay = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogOverlay, {
	className: cn("fixed inset-0 z-50 bg-black/80  data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0", className),
	...props,
	ref
}));
SheetOverlay.displayName = DialogOverlay.displayName;
var sheetVariants = cva("fixed z-50 gap-4 bg-background p-6 shadow-lg transition ease-in-out data-[state=closed]:duration-300 data-[state=open]:duration-500 data-[state=open]:animate-in data-[state=closed]:animate-out", {
	variants: { side: {
		top: "inset-x-0 top-0 border-b data-[state=closed]:slide-out-to-top data-[state=open]:slide-in-from-top",
		bottom: "inset-x-0 bottom-0 border-t data-[state=closed]:slide-out-to-bottom data-[state=open]:slide-in-from-bottom",
		left: "inset-y-0 left-0 h-full w-3/4 border-r data-[state=closed]:slide-out-to-left data-[state=open]:slide-in-from-left sm:max-w-sm",
		right: "inset-y-0 right-0 h-full w-3/4 border-l data-[state=closed]:slide-out-to-right data-[state=open]:slide-in-from-right sm:max-w-sm"
	} },
	defaultVariants: { side: "right" }
});
var SheetContent = import_react.forwardRef(({ side = "right", className, children, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SheetPortal, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SheetOverlay, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
	ref,
	className: cn(sheetVariants({ side }), className),
	...props,
	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogClose, {
		className: "absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background cursor-pointer transition-opacity hover:opacity-100 focus:outline-hidden focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none data-[state=open]:bg-secondary",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "sr-only",
			children: "Close"
		})]
	}), children]
})] }));
SheetContent.displayName = DialogContent.displayName;
var SheetHeader = ({ className, ...props }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
	className: cn("flex flex-col space-y-2 text-center sm:text-left", className),
	...props
});
SheetHeader.displayName = "SheetHeader";
var SheetFooter = ({ className, ...props }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
	className: cn("flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2", className),
	...props
});
SheetFooter.displayName = "SheetFooter";
var SheetTitle = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, {
	ref,
	className: cn("text-lg font-semibold text-foreground", className),
	...props
}));
SheetTitle.displayName = DialogTitle.displayName;
var SheetDescription = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, {
	ref,
	className: cn("text-sm text-muted-foreground", className),
	...props
}));
SheetDescription.displayName = DialogDescription.displayName;
var TABLE_STATUS = {
	LIBRE: {
		label: "Libre",
		card: "border-success/60 bg-success/10",
		dot: "bg-success"
	},
	OCUPADA: {
		label: "Ocupada",
		card: "border-primary/60 bg-primary/10",
		dot: "bg-primary"
	},
	ESPERANDO_ORDEN: {
		label: "Esperando orden",
		card: "border-warning bg-warning/20",
		dot: "bg-warning"
	},
	COMIENDO: {
		label: "Comiendo",
		card: "border-info/60 bg-info/10",
		dot: "bg-info"
	},
	ESPERANDO_CUENTA: {
		label: "Esperando cuenta",
		card: "border-crimson/70 bg-crimson/10",
		dot: "bg-crimson"
	},
	POR_LIMPIAR: {
		label: "Por limpiar",
		card: "border-input bg-muted",
		dot: "bg-muted-foreground"
	},
	RESERVADA: {
		label: "Reservada",
		card: "border-reserved/60 bg-reserved/10",
		dot: "bg-reserved"
	}
};
var ZONES = [
	"Todas",
	"Salón",
	"Terraza",
	"Barra",
	"VIP"
];
function FloorScreen() {
	const me = useStaff();
	const tables = useDomain((d) => d.tables);
	const orders = useDomain((d) => d.orders);
	const staff = useDomain((d) => d.staff);
	const now = useNow();
	const [zone, setZone] = (0, import_react.useState)("Todas");
	const [onlyMine, setOnlyMine] = (0, import_react.useState)(me.role === "MESERO");
	const [selectedId, setSelectedId] = (0, import_react.useState)(null);
	const visible = tables.filter((t) => (zone === "Todas" || t.zone === zone) && (!onlyMine || t.waiterId === me.id || t.status === "LIBRE"));
	const selected = tables.find((t) => t.id === selectedId) ?? null;
	const chip = "touch rounded-full border px-4 text-sm font-medium transition-colors";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-end justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-2xl font-bold",
					children: "Comedor"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-sm text-muted-foreground",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "num",
							children: tables.filter((t) => t.orderId).length
						}),
						" mesas ocupadas de",
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "num",
							children: tables.length
						})
					]
				})] }), me.role === "MESERO" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					"aria-pressed": onlyMine,
					onClick: () => setOnlyMine((v) => !v),
					className: cn(chip, onlyMine ? "border-primary bg-primary text-primary-foreground" : "bg-card"),
					children: "Mis mesas y libres"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex gap-2 overflow-x-auto pb-1",
				role: "tablist",
				"aria-label": "Zonas",
				children: ZONES.map((z) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					role: "tab",
					"aria-selected": zone === z,
					onClick: () => setZone(z),
					className: cn(chip, "shrink-0", zone === z ? "border-foreground bg-foreground text-background" : "bg-card hover:bg-accent"),
					children: z
				}, z))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground",
				children: Object.values(TABLE_STATUS).map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "flex items-center gap-1.5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: cn("size-2.5 rounded-full", s.dot) }),
						" ",
						s.label
					]
				}, s.label))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5",
				children: visible.map((t) => {
					const s = TABLE_STATUS[t.status];
					const ready = orders.find((o) => o.id === t.orderId)?.items.some((i) => i.status === "LISTO") ?? false;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => setSelectedId(t.id),
						className: cn("relative flex min-h-32 flex-col rounded-xl border-2 p-3 text-left transition-shadow hover:shadow-lift focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring", s.card),
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "flex items-start justify-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-display text-lg font-bold",
									children: t.name
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "num flex items-center gap-1 text-xs text-muted-foreground",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "size-3.5" }), t.guests > 0 ? `${t.guests}/${t.seats}` : t.seats]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "mt-1 flex items-center gap-1.5 text-sm font-medium",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: cn("size-2.5 rounded-full", s.dot) }), t.mergedInto ? `Unida a ${tables.find((x) => x.id === t.mergedInto)?.name ?? ""}` : s.label]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "mt-auto flex items-end justify-between gap-2 pt-2 text-xs text-muted-foreground",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "truncate",
									children: t.reservation ? `${t.reservation.name} · ${t.reservation.time}` : t.waiterId ? staffName({ staff }, t.waiterId) : t.zone
								}), t.seatedAt !== null && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "num flex shrink-0 items-center gap-1 text-foreground",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "size-3.5" }),
										" ",
										elapsed(now - t.seatedAt)
									]
								})]
							}),
							ready && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "absolute -top-2 -right-2 flex size-7 items-center justify-center rounded-full bg-crimson text-crimson-foreground",
								title: "Hay platillos listos",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BellRing, { className: "size-4" })
							})
						]
					}, t.id);
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sheet, {
				open: selected !== null,
				onOpenChange: (open) => !open && setSelectedId(null),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SheetContent, {
					className: "w-full overflow-auto sm:max-w-md",
					children: selected && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TablePanel, {
						table: selected,
						close: () => setSelectedId(null)
					})
				})
			})
		]
	});
}
function TablePanel({ table, close }) {
	const me = useStaff();
	const navigate = useNavigate();
	const tables = useDomain((d) => d.tables);
	const staff = useDomain((d) => d.staff);
	const order = useDomain((d) => d.orders.find((o) => o.id === table.orderId));
	const waiters = staff.filter((s) => s.role === "MESERO");
	const [guests, setGuests] = (0, import_react.useState)(Math.min(2, table.seats));
	const [waiterId, setWaiterId] = (0, import_react.useState)(me.role === "MESERO" ? me.id : waiters[0]?.id ?? "");
	const [resName, setResName] = (0, import_react.useState)("");
	const [resTime, setResTime] = (0, import_react.useState)("20:00");
	const canOrder = canAccess(me.role, "/comanda");
	const canHost = me.role === "HOSTESS" || me.role === "ADMIN";
	const free = table.status === "LIBRE" || table.status === "RESERVADA";
	const mergeable = tables.filter((t) => t.status === "LIBRE" && t.zone === table.zone && t.id !== table.id);
	const merged = tables.filter((t) => t.mergedInto === table.id);
	const hasReady = order?.items.some((i) => i.status === "LISTO") ?? false;
	const step = "touch inline-flex items-center justify-center rounded-lg border bg-card hover:bg-accent";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SheetHeader, {
				className: "text-left",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SheetTitle, {
					className: "text-2xl",
					children: table.name
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SheetDescription, { children: [
					table.zone,
					" · ",
					table.seats,
					" lugares · ",
					TABLE_STATUS[table.status].label,
					table.reservation && ` · ${table.reservation.name}, ${table.reservation.time}`
				] })]
			}),
			table.mergedInto && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				variant: "outline",
				className: "h-12 w-full",
				onClick: () => {
					dispatch({
						type: "table/unmerge",
						tableId: table.id
					});
					close();
				},
				children: ["Separar de ", tables.find((t) => t.id === table.mergedInto)?.name]
			}),
			free && !table.mergedInto && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "space-y-3 rounded-xl border bg-card p-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "font-bold",
						children: "Sentar comensales"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Comensales" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									className: step,
									onClick: () => setGuests((g) => Math.max(1, g - 1)),
									"aria-label": "Quitar comensal",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Minus, { className: "size-5" })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "num w-8 text-center text-xl font-bold",
									children: guests
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									className: step,
									onClick: () => setGuests((g) => Math.min(table.seats + 4, g + 1)),
									"aria-label": "Agregar comensal",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "size-5" })
								})
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "waiter",
							children: "Mesero responsable"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
							value: waiterId,
							onValueChange: setWaiterId,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
								id: "waiter",
								className: "h-12",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: waiters.map((w) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
								value: w.id,
								children: w.name
							}, w.id)) })]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						className: "h-12 w-full text-base font-semibold",
						disabled: !waiterId,
						onClick: () => {
							const orderId = dispatch({
								type: "table/seat",
								tableId: table.id,
								guests,
								waiterId
							});
							if (canOrder) navigate({
								to: "/comanda/$orderId",
								params: { orderId }
							});
							else close();
						},
						children: canOrder ? "Sentar y tomar comanda" : "Sentar mesa"
					})
				]
			}),
			table.status === "LIBRE" && canHost && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "space-y-3 rounded-xl border bg-card p-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "font-bold",
						children: "Reservar"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-[minmax(0,1fr)_7rem] gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "res-name",
								children: "A nombre de"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: "res-name",
								className: "h-12",
								value: resName,
								onChange: (e) => setResName(e.target.value)
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "res-time",
								children: "Hora"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: "res-time",
								type: "time",
								className: "num h-12",
								value: resTime,
								onChange: (e) => setResTime(e.target.value)
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "outline",
						className: "h-12 w-full",
						disabled: !resName.trim(),
						onClick: () => {
							dispatch({
								type: "table/reserve",
								tableId: table.id,
								name: resName.trim(),
								time: resTime
							});
							close();
						},
						children: "Guardar reserva"
					})
				]
			}),
			table.status === "RESERVADA" && canHost && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				variant: "outline",
				className: "h-12 w-full",
				onClick: () => {
					dispatch({
						type: "table/status",
						tableId: table.id,
						status: "LIBRE"
					});
					close();
				},
				children: "Liberar reserva"
			}),
			order && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "space-y-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-2 gap-2 text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-lg border bg-card p-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-muted-foreground",
								children: "Comensales"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "num text-lg font-bold",
								children: table.guests
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-lg border bg-card p-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-muted-foreground",
								children: "Platillos"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "num text-lg font-bold",
								children: order.items.length
							})]
						})]
					}),
					canOrder && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						asChild: true,
						className: "h-12 w-full text-base font-semibold",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/comanda/$orderId",
							params: { orderId: order.id },
							children: "Abrir comanda"
						})
					}),
					hasReady && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						variant: "secondary",
						className: "h-12 w-full border",
						onClick: () => dispatch({
							type: "order/deliver",
							orderId: order.id
						}),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BellRing, {}), " Marcar listos como entregados"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "change-waiter",
							children: "Mesero responsable"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
							value: table.waiterId ?? "",
							onValueChange: (v) => dispatch({
								type: "table/waiter",
								tableId: table.id,
								waiterId: v
							}),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
								id: "change-waiter",
								className: "h-12",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: waiters.map((w) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
								value: w.id,
								children: w.name
							}, w.id)) })]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "merge",
								children: "Unir con otra mesa libre"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
								value: "",
								onValueChange: (v) => dispatch({
									type: "table/merge",
									tableId: v,
									intoId: table.id
								}),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
									id: "merge",
									className: "h-12",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: mergeable.length ? "Elige una mesa" : "No hay mesas libres en la zona" })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: mergeable.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectItem, {
									value: t.id,
									children: [
										t.name,
										" · ",
										t.seats,
										" lugares"
									]
								}, t.id)) })]
							}),
							merged.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								variant: "outline",
								className: "h-12 w-full",
								onClick: () => dispatch({
									type: "table/unmerge",
									tableId: t.id
								}),
								children: ["Separar ", t.name]
							}, t.id))
						]
					})
				]
			}),
			table.status === "POR_LIMPIAR" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				className: "h-12 w-full text-base font-semibold",
				onClick: () => {
					dispatch({
						type: "table/status",
						tableId: table.id,
						status: "LIBRE"
					});
					close();
				},
				children: "Mesa limpia y lista"
			})
		]
	});
}
var SplitComponent = FloorScreen;
//#endregion
export { SplitComponent as component };
