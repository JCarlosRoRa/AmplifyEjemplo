import { r as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { M as require_jsx_runtime, a as Overlay2, c as Title2, i as Description2, n as Cancel, o as Portal2, r as Content2, s as Root2, t as Action } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { s as useStaff } from "./session-Xua_P8F0.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { E as useDomain, S as staffName, _ as shiftSummary, a as clock, c as dispatch, d as lineTotal, g as round2, i as changeDue, m as orderTotals, o as cn, p as money } from "./store--fQOkvEe.mjs";
import { n as buttonVariants, t as Button } from "./button-OFGg0TVo.mjs";
import { C as Landmark, E as FileText, H as Ban, V as Banknote, W as ArrowLeftRight, d as Printer, k as CreditCard, l as Search, o as Trash2, p as Percent, s as ShieldCheck } from "../_libs/lucide-react.mjs";
import { a as DialogTitle, i as DialogHeader, n as DialogContent, r as DialogDescription, t as Dialog } from "./dialog-C5iSlMg8.mjs";
import { t as Label } from "./label-Dne-7Ls_.mjs";
import { t as PinPad } from "./PinPad-BjdrR5wt.mjs";
import { t as Input } from "./input-CWkm8BpH.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/CashierScreen-CaqQyWqs.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var AlertDialog = Root2;
var AlertDialogPortal = Portal2;
var AlertDialogOverlay = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Overlay2, {
	className: cn("fixed inset-0 z-50 bg-black/80 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0", className),
	...props,
	ref
}));
AlertDialogOverlay.displayName = Overlay2.displayName;
var AlertDialogContent = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogPortal, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogOverlay, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Content2, {
	ref,
	className: cn("fixed left-[50%] top-[50%] z-50 grid w-full max-w-lg translate-x-[-50%] translate-y-[-50%] gap-4 border bg-background p-6 shadow-lg duration-200 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 sm:rounded-lg", className),
	...props
})] }));
AlertDialogContent.displayName = Content2.displayName;
var AlertDialogHeader = ({ className, ...props }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
	className: cn("flex flex-col space-y-2 text-center sm:text-left", className),
	...props
});
AlertDialogHeader.displayName = "AlertDialogHeader";
var AlertDialogFooter = ({ className, ...props }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
	className: cn("flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2", className),
	...props
});
AlertDialogFooter.displayName = "AlertDialogFooter";
var AlertDialogTitle = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Title2, {
	ref,
	className: cn("text-lg font-semibold", className),
	...props
}));
AlertDialogTitle.displayName = Title2.displayName;
var AlertDialogDescription = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Description2, {
	ref,
	className: cn("text-sm text-muted-foreground", className),
	...props
}));
AlertDialogDescription.displayName = Description2.displayName;
var AlertDialogAction = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Action, {
	ref,
	className: cn(buttonVariants(), className),
	...props
}));
AlertDialogAction.displayName = Action.displayName;
var AlertDialogCancel = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cancel, {
	ref,
	className: cn(buttonVariants({ variant: "outline" }), "mt-2 sm:mt-0", className),
	...props
}));
AlertDialogCancel.displayName = Cancel.displayName;
/** Asks for an administrator's PIN before a protected action (discounts, courtesies, voids). */
function AdminPinDialog({ open, onOpenChange, title, onAuthorized }) {
	const staff = useDomain((d) => d.staff);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		open,
		onOpenChange,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
			className: "max-w-sm",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogTitle, {
				className: "flex items-center gap-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "size-5 text-primary" }),
					" ",
					title
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, { children: "Requiere el PIN de un administrador." })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PinPad, { onTry: (pin) => {
				const admin = staff.find((s) => s.role === "ADMIN" && s.pin === pin);
				if (!admin) return false;
				onAuthorized(admin.name);
				onOpenChange(false);
				return true;
			} })]
		})
	});
}
/** 80 mm thermal layout; the browser's print dialog also saves it as PDF. */
function Receipt$1({ title, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "print-area num mx-auto w-full max-w-[80mm] rounded-md border bg-card p-4 text-xs leading-relaxed",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-center text-sm font-bold",
					children: "BrasaOS"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mb-2 text-center",
					children: title
				}),
				children
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
			variant: "outline",
			className: "h-12 w-full",
			onClick: () => window.print(),
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Printer, {}), " Imprimir o guardar PDF"]
		})]
	});
}
function Row({ label, value, bold = false }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
		className: `flex justify-between gap-3 ${bold ? "font-bold" : ""}`,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: label }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: value })]
	});
}
var Rule = () => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("hr", { className: "my-2 border-dashed border-current/40" });
var METHODS = [
	{
		id: "EFECTIVO",
		label: "Efectivo",
		icon: Banknote
	},
	{
		id: "TARJETA",
		label: "Tarjeta",
		icon: CreditCard
	},
	{
		id: "TRANSFERENCIA",
		label: "Transferencia",
		icon: Landmark
	}
];
var num = (v) => {
	const n = Number.parseFloat(v);
	return Number.isFinite(n) && n > 0 ? round2(n) : 0;
};
function CashierScreen() {
	const me = useStaff();
	const shift = useDomain((d) => d.shifts.find((s) => s.status === "ABIERTO"));
	const orders = useDomain((d) => d.orders);
	const tables = useDomain((d) => d.tables);
	const [query, setQuery] = (0, import_react.useState)("");
	const [selectedId, setSelectedId] = (0, import_react.useState)(null);
	const [ticket, setTicket] = (0, import_react.useState)(null);
	const [moving, setMoving] = (0, import_react.useState)(false);
	const [report, setReport] = (0, import_react.useState)(false);
	const searchRef = (0, import_react.useRef)(null);
	const payRef = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		const onKey = (e) => {
			if (e.key === "F1") {
				e.preventDefault();
				searchRef.current?.focus();
			} else if (e.key === "F2") {
				e.preventDefault();
				payRef.current?.click();
			} else if (e.key === "Escape") setSelectedId(null);
		};
		window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	}, []);
	if (!shift) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(OpenShift, { cashierId: me.id });
	const open = orders.filter((o) => o.status === "ABIERTA" && orderTotals(o).subtotal > 0).filter((o) => o.label.toLowerCase().includes(query.trim().toLowerCase()));
	const waiting = (o) => tables.find((t) => t.id === o.tableId)?.status === "ESPERANDO_CUENTA";
	open.sort((a, b) => Number(waiting(b)) - Number(waiting(a)));
	const selected = orders.find((o) => o.id === selectedId && o.status === "ABIERTA") ?? null;
	const paid = orders.filter((o) => o.shiftId === shift.id && o.status === "PAGADA").slice(-5).reverse();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-end justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-2xl font-bold",
					children: "Caja"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-sm text-muted-foreground",
					children: [
						"Turno abierto a las ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "num",
							children: clock(shift.openedAt)
						}),
						" · fondo ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "num",
							children: money(shift.openingFloat)
						})
					]
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap gap-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							variant: "outline",
							className: "h-12",
							onClick: () => setMoving(true),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeftRight, {}), " Entrada / salida"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							variant: "outline",
							className: "h-12",
							onClick: () => setReport(true),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, {}), " Corte X"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							asChild: true,
							className: "h-12 font-semibold",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/corte",
								children: "Cierre de caja"
							})
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-5 lg:grid-cols-[22rem_minmax(0,1fr)]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					"aria-label": "Cuentas abiertas",
					className: "space-y-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "pointer-events-none absolute top-1/2 left-3 size-5 -translate-y-1/2 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								ref: searchRef,
								value: query,
								onChange: (e) => setQuery(e.target.value),
								placeholder: "Buscar cuenta (F1)",
								"aria-label": "Buscar cuenta",
								className: "h-12 pl-10 text-base"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
							className: "space-y-2",
							children: [open.map((o) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								"aria-pressed": selectedId === o.id,
								onClick: () => setSelectedId(o.id),
								className: cn("flex min-h-16 w-full items-center justify-between gap-3 rounded-xl border-2 bg-card px-4 py-3 text-left transition-colors hover:border-primary", selectedId === o.id ? "border-primary" : "border-border"),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "block truncate font-display font-bold",
										children: o.label
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: cn("text-xs", waiting(o) ? "font-semibold text-crimson" : "text-muted-foreground"),
										children: waiting(o) ? "Esperando cuenta" : `Abierta ${clock(o.openedAt)}`
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "num shrink-0 text-lg font-bold",
									children: money(orderTotals(o).total)
								})]
							}) }, o.id)), open.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
								className: "rounded-xl border border-dashed py-10 text-center text-sm text-muted-foreground",
								children: "No hay cuentas por cobrar."
							})]
						}),
						paid.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-5 mb-2 text-xs font-semibold tracking-wide text-muted-foreground uppercase",
							children: "Últimas cobradas"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "space-y-1",
							children: paid.map((o) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "flex items-center justify-between gap-2 text-sm",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "truncate",
									children: [
										o.label,
										" · ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "num",
											children: money(orderTotals(o).total)
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									variant: "ghost",
									className: "h-10",
									onClick: () => setTicket(o),
									children: "Ticket"
								})]
							}, o.id))
						})] })
					]
				}), selected ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkout, {
					order: selected,
					shift,
					payRef,
					onPaid: (o) => {
						setSelectedId(null);
						setTicket(o);
					},
					onCancel: () => setSelectedId(null)
				}, selected.id) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "hidden items-center justify-center rounded-xl border border-dashed p-10 text-center text-muted-foreground lg:flex",
					children: "Elige una cuenta para cobrarla. F1 busca, F2 cobra, ESC cancela."
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MovementDialog, {
				open: moving,
				onOpenChange: setMoving,
				shiftId: shift.id
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
				open: report,
				onOpenChange: setReport,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
					className: "max-h-[90vh] max-w-sm overflow-auto",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, { children: "Corte X" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, { children: "Informe parcial. No cierra el turno ni reinicia los acumulados." })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShiftReport, {
						shift,
						title: "Corte X · parcial"
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
				open: ticket !== null,
				onOpenChange: (o) => !o && setTicket(null),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
					className: "max-h-[90vh] max-w-sm overflow-auto",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, { children: "Ticket" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, { children: "Cuenta cobrada." })] }), ticket && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(OrderTicket, { order: ticket })]
				})
			})
		]
	});
}
function OpenShift({ cashierId }) {
	const [mode, setMode] = (0, import_react.useState)("fijo");
	const [amount, setAmount] = (0, import_react.useState)("2000");
	const value = mode === "fijo" ? 2e3 : num(amount);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-md space-y-5 rounded-2xl border bg-card p-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-2xl font-bold",
				children: "Abrir turno de caja"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted-foreground",
				children: "Cuenta el fondo inicial antes de empezar a cobrar."
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid grid-cols-2 gap-2",
				children: ["fijo", "variable"].map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					"aria-pressed": mode === m,
					onClick: () => setMode(m),
					className: cn("touch rounded-lg border text-sm font-semibold", mode === m ? "border-primary bg-primary text-primary-foreground" : "bg-card"),
					children: m === "fijo" ? "Fondo fijo $2,000" : "Fondo variable"
				}, m))
			}),
			mode === "variable" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
					htmlFor: "float",
					children: "Fondo inicial"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
					id: "float",
					inputMode: "decimal",
					className: "num h-12 text-lg",
					value: amount,
					onChange: (e) => setAmount(e.target.value)
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				className: "h-12 w-full text-base font-semibold",
				disabled: value <= 0,
				onClick: () => dispatch({
					type: "shift/open",
					cashierId,
					openingFloat: value
				}),
				children: ["Abrir turno con ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "num",
					children: money(value)
				})]
			})
		]
	});
}
function Checkout({ order, shift, payRef, onPaid, onCancel }) {
	const totals = orderTotals(order);
	const [amounts, setAmounts] = (0, import_react.useState)({
		EFECTIVO: "",
		TARJETA: "",
		TRANSFERENCIA: ""
	});
	const [tip, setTip] = (0, import_react.useState)("");
	const [tipMethod, setTipMethod] = (0, import_react.useState)("TARJETA");
	const [received, setReceived] = (0, import_react.useState)("");
	const [discounting, setDiscounting] = (0, import_react.useState)(false);
	const [voiding, setVoiding] = (0, import_react.useState)(false);
	const paid = round2(METHODS.reduce((s, m) => s + num(amounts[m.id]), 0));
	const remaining = round2(totals.total - paid);
	const tipValue = num(tip);
	const cashOwed = round2(num(amounts.EFECTIVO) + (tipMethod === "EFECTIVO" ? tipValue : 0));
	const canPay = totals.subtotal > 0 && Math.abs(remaining) < .005;
	const all = (m) => setAmounts({
		EFECTIVO: "",
		TARJETA: "",
		TRANSFERENCIA: "",
		[m]: String(totals.total)
	});
	const pay = () => {
		const payments = METHODS.map((m) => ({
			method: m.id,
			amount: num(amounts[m.id])
		})).filter((p) => p.amount > 0);
		dispatch({
			type: "order/pay",
			orderId: order.id,
			payments,
			tip: tipValue,
			tipMethod: tipValue > 0 ? tipMethod : null,
			shiftId: shift.id
		});
		toast.success(`${order.label} cobrada`);
		onPaid({
			...order,
			status: "PAGADA",
			payments,
			tip: tipValue,
			tipMethod: tipValue > 0 ? tipMethod : null,
			items: order.items.filter((i) => i.status !== "BORRADOR")
		});
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		"aria-label": `Cobro de ${order.label}`,
		className: "space-y-4 rounded-xl border bg-card p-4 md:p-5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-start justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-xl font-bold",
					children: order.label
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-sm text-muted-foreground",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "num",
						children: order.guests
					}), " comensales"]
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						variant: "outline",
						className: "h-12",
						onClick: () => setDiscounting(true),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Percent, {}), " Descuento o cortesía"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						className: "danger-zone touch inline-flex items-center gap-2 rounded-md px-3 text-sm font-semibold",
						onClick: () => setVoiding(true),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ban, { className: "size-4" }), " Anular cuenta"]
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "max-h-48 divide-y overflow-auto rounded-lg border text-sm",
				children: order.items.filter((i) => i.status !== "BORRADOR").map((i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "flex justify-between gap-3 px-3 py-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "min-w-0 truncate",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "num",
								children: [i.qty, "×"]
							}),
							" ",
							i.name
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "num",
						children: money(lineTotal(i))
					})]
				}, i.id))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-1 text-sm",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "flex justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-muted-foreground",
							children: "Subtotal"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "num",
							children: money(totals.subtotal)
						})]
					}),
					order.discountPct > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "flex justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-muted-foreground",
							children: [
								"Descuento ",
								order.discountPct,
								"%"
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "num",
							children: ["−", money(totals.discount)]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "flex items-baseline justify-between pt-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-display text-base font-bold",
							children: "Total a cobrar"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "num text-3xl font-bold",
							children: money(totals.total)
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", {
				className: "space-y-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("legend", {
						className: "mb-2 text-sm font-semibold",
						children: "Forma de pago"
					}),
					METHODS.map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-[minmax(0,1fr)_8.5rem] gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							variant: "outline",
							className: "h-12 justify-start",
							onClick: () => all(m.id),
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(m.icon, {}),
								" Todo en ",
								m.label.toLowerCase()
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							inputMode: "decimal",
							"aria-label": `Monto en ${m.label.toLowerCase()}`,
							placeholder: "0.00",
							className: "num h-12 text-right text-base",
							value: amounts[m.id],
							onChange: (e) => setAmounts((a) => ({
								...a,
								[m.id]: e.target.value
							}))
						})]
					}, m.id)),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: cn("flex justify-between rounded-lg px-3 py-2 text-sm font-semibold", canPay ? "bg-success/15" : "bg-warning/25"),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: remaining > 0 ? "Falta por cubrir" : remaining < 0 ? "Sobra en los pagos" : "Pagos completos" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "num",
							children: money(Math.abs(remaining))
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", {
				className: "grid gap-2 sm:grid-cols-[minmax(0,1fr)_8.5rem]",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("legend", {
						className: "mb-2 text-sm font-semibold",
						children: "Propina"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap gap-2",
						children: [[
							10,
							15,
							20
						].map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							className: "touch num rounded-lg border bg-card px-3 text-sm font-semibold hover:bg-accent",
							onClick: () => setTip(String(round2(totals.total * p / 100))),
							children: [p, "%"]
						}, p)), METHODS.map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							"aria-pressed": tipMethod === m.id,
							"aria-label": `Propina en ${m.label.toLowerCase()}`,
							onClick: () => setTipMethod(m.id),
							className: cn("touch inline-flex items-center justify-center rounded-lg border", tipMethod === m.id ? "border-foreground bg-foreground text-background" : "bg-card"),
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(m.icon, { className: "size-5" })
						}, m.id))]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						inputMode: "decimal",
						"aria-label": "Monto de propina",
						placeholder: "0.00",
						className: "num h-12 text-right text-base",
						value: tip,
						onChange: (e) => setTip(e.target.value)
					})
				]
			}),
			cashOwed > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-[minmax(0,1fr)_8.5rem] items-center gap-2 rounded-lg border bg-muted/50 p-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
					htmlFor: "received",
					children: "Efectivo recibido"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-sm",
					children: ["Cambio: ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "num text-lg font-bold",
						children: money(changeDue(num(received), cashOwed))
					})]
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
					id: "received",
					inputMode: "decimal",
					placeholder: String(cashOwed),
					className: "num h-12 bg-card text-right text-base",
					value: received,
					onChange: (e) => setReceived(e.target.value)
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-2 sm:grid-cols-[auto_minmax(0,1fr)]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "outline",
					className: "h-14",
					onClick: onCancel,
					children: "Cancelar (ESC)"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					ref: payRef,
					className: "h-14 text-lg font-bold",
					disabled: !canPay,
					onClick: pay,
					children: "Cobrar (F2)"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DiscountDialog, {
				open: discounting,
				onOpenChange: setDiscounting,
				order
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(VoidDialog, {
				open: voiding,
				onOpenChange: setVoiding,
				order,
				onDone: onCancel
			})
		]
	});
}
function DiscountDialog({ open, onOpenChange, order }) {
	const [pct, setPct] = (0, import_react.useState)(10);
	const [reason, setReason] = (0, import_react.useState)("");
	const [asking, setAsking] = (0, import_react.useState)(false);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		open,
		onOpenChange,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
			className: "max-w-sm",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, { children: "Descuento o cortesía" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, { children: "Queda registrado en auditoría con quién lo autorizó." })] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid grid-cols-4 gap-2",
					children: [
						10,
						15,
						50,
						100
					].map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						"aria-pressed": pct === p,
						onClick: () => setPct(p),
						className: cn("touch num rounded-lg border text-sm font-semibold", pct === p ? "border-primary bg-primary text-primary-foreground" : "bg-card"),
						children: p === 100 ? "Cortesía" : `${p}%`
					}, p))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
						htmlFor: "disc-reason",
						children: "Motivo"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						id: "disc-reason",
						className: "h-12",
						value: reason,
						onChange: (e) => setReason(e.target.value)
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					className: "h-12 font-semibold",
					disabled: !reason.trim(),
					onClick: () => {
						onOpenChange(false);
						setAsking(true);
					},
					children: "Pedir autorización"
				})
			]
		})
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdminPinDialog, {
		open: asking,
		onOpenChange: setAsking,
		title: "Autorizar descuento",
		onAuthorized: (admin) => {
			dispatch({
				type: "order/discount",
				orderId: order.id,
				pct,
				reason: reason.trim(),
				authorizedBy: admin
			});
			toast.success("Descuento aplicado");
		}
	})] });
}
function VoidDialog({ open, onOpenChange, order, onDone }) {
	const [reason, setReason] = (0, import_react.useState)("");
	const [asking, setAsking] = (0, import_react.useState)(false);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialog, {
		open,
		onOpenChange,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogContent, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogTitle, {
				className: "flex items-center gap-2 text-danger",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "size-5" }),
					" Anular la cuenta de ",
					order.label
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogDescription, { children: "La cuenta se cancela sin cobro y la mesa queda por limpiar. No se puede deshacer." })] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
					htmlFor: "void-reason",
					children: "Motivo de la anulación"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
					id: "void-reason",
					className: "h-12",
					value: reason,
					onChange: (e) => setReason(e.target.value)
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogFooter, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogCancel, {
				className: "h-12",
				children: "No anular"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogAction, {
				className: "danger-zone h-12 hover:bg-danger-surface",
				disabled: !reason.trim(),
				onClick: () => setAsking(true),
				children: "Sí, anular"
			})] })
		] })
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdminPinDialog, {
		open: asking,
		onOpenChange: setAsking,
		title: "Autorizar anulación",
		onAuthorized: (admin) => {
			dispatch({
				type: "order/void",
				orderId: order.id,
				reason: reason.trim(),
				authorizedBy: admin
			});
			toast("Cuenta anulada");
			onDone();
		}
	})] });
}
function MovementDialog({ open, onOpenChange, shiftId }) {
	const [kind, setKind] = (0, import_react.useState)("SALIDA");
	const [amount, setAmount] = (0, import_react.useState)("");
	const [note, setNote] = (0, import_react.useState)("");
	const labels = {
		SALIDA: "Salida",
		ENTRADA: "Entrada",
		DEVOLUCION: "Devolución"
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		open,
		onOpenChange,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
			className: "max-w-sm",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, { children: "Movimiento de efectivo" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, { children: "Caja chica: entradas, salidas y devoluciones del turno." })] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid grid-cols-3 gap-2",
					children: Object.keys(labels).map((k) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						"aria-pressed": kind === k,
						onClick: () => setKind(k),
						className: cn("touch rounded-lg border text-sm font-semibold", kind === k ? "border-primary bg-primary text-primary-foreground" : "bg-card"),
						children: labels[k]
					}, k))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
						htmlFor: "mov-amount",
						children: "Monto"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						id: "mov-amount",
						inputMode: "decimal",
						className: "num h-12 text-lg",
						value: amount,
						onChange: (e) => setAmount(e.target.value)
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
						htmlFor: "mov-note",
						children: "Concepto"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						id: "mov-note",
						className: "h-12",
						value: note,
						onChange: (e) => setNote(e.target.value)
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					className: "h-12 font-semibold",
					disabled: num(amount) <= 0 || !note.trim(),
					onClick: () => {
						dispatch({
							type: "shift/movement",
							shiftId,
							kind,
							amount: num(amount),
							note: note.trim()
						});
						setAmount("");
						setNote("");
						onOpenChange(false);
						toast.success("Movimiento registrado");
					},
					children: "Registrar"
				})
			]
		})
	});
}
function ShiftReport({ shift, title }) {
	const orders = useDomain((d) => d.orders);
	const staff = useDomain((d) => d.staff);
	const s = shiftSummary({ orders }, shift);
	const c = shift.closing;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Receipt$1, {
		title,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
				label: "Cajero",
				value: staffName({ staff }, shift.cashierId)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
				label: "Apertura",
				value: clock(shift.openedAt)
			}),
			c && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
				label: "Cierre",
				value: clock(c.at)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
				label: "Cuentas cobradas",
				value: String(s.closedOrders)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Rule, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
				label: "Fondo inicial",
				value: money(shift.openingFloat)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
				label: "Ventas efectivo",
				value: money(s.sales.EFECTIVO)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
				label: "Ventas tarjeta",
				value: money(s.sales.TARJETA)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
				label: "Ventas transferencia",
				value: money(s.sales.TRANSFERENCIA)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
				label: "Entradas",
				value: money(s.entradas)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
				label: "Salidas caja chica",
				value: `−${money(s.salidas)}`
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
				label: "Devoluciones",
				value: `−${money(s.devoluciones)}`
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Rule, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
				label: "Efectivo esperado",
				value: money(s.expectedCash),
				bold: true
			}),
			c && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
					label: "Efectivo contado",
					value: money(c.countedCash)
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
					label: "Diferencia efectivo",
					value: money(round2(c.countedCash - c.expectedCash)),
					bold: true
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
					label: "Diferencia tarjeta",
					value: money(round2(c.countedCard - c.expectedCard))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
					label: "Diferencia transferencia",
					value: money(round2(c.countedTransfer - c.expectedTransfer))
				}),
				c.note && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-1",
					children: ["Nota: ", c.note]
				})
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Rule, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
				label: "Propinas por repartir",
				value: money(round2(s.tips.EFECTIVO + s.tips.TARJETA + s.tips.TRANSFERENCIA))
			})
		]
	});
}
function OrderTicket({ order }) {
	const t = orderTotals(order);
	const labels = {
		EFECTIVO: "Efectivo",
		TARJETA: "Tarjeta",
		TRANSFERENCIA: "Transferencia"
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Receipt$1, {
		title: order.label,
		children: [
			order.items.map((i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
				label: `${i.qty}× ${i.name}`,
				value: money(lineTotal(i))
			}, i.id)),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Rule, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
				label: "Subtotal",
				value: money(t.subtotal)
			}),
			t.discount > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
				label: `Descuento ${order.discountPct}%`,
				value: `−${money(t.discount)}`
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
				label: "Total",
				value: money(t.total),
				bold: true
			}),
			order.payments.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
				label: labels[p.method],
				value: money(p.amount)
			}, p.method)),
			order.tip > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
				label: "Propina",
				value: money(order.tip)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Rule, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-center",
				children: "¡Gracias por su visita!"
			})
		]
	});
}
//#endregion
export { AlertDialogDescription as a, AlertDialogTitle as c, AlertDialogContent as i, CashierScreen as l, AlertDialogAction as n, AlertDialogFooter as o, AlertDialogCancel as r, AlertDialogHeader as s, AlertDialog as t, ShiftReport as u };
