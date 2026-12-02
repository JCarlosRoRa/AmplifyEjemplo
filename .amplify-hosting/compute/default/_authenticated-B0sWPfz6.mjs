import { r as __toESM } from "./_runtime.mjs";
import { u as require_react } from "./_libs/@floating-ui/react-dom+[...].mjs";
import { b as Navigate, h as Outlet, x as useNavigate, y as Link } from "./_libs/@tanstack/react-router+[...].mjs";
import { M as require_jsx_runtime } from "./_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { a as modulesFor, c as usesDarkStation, o as useSession, s as useStaff, t as ROLE_LABEL } from "./_ssr/session-Xua_P8F0.mjs";
import { n as toast } from "./_libs/sonner.mjs";
import { C as stockLevel, E as useDomain, a as clock, c as dispatch, m as orderTotals, n as avgPrepMinutes, o as cn, p as money, u as inPrep, v as signOutOtherTerminals } from "./_ssr/store--fQOkvEe.mjs";
import { t as Button } from "./_ssr/button-OFGg0TVo.mjs";
import { L as Boxes, P as ChefHat, a as TriangleAlert, g as Martini, j as CircleCheck, n as Wallet, r as UtensilsCrossed, v as LogOut, x as LayoutDashboard, y as Lock, z as Bell } from "./_libs/lucide-react.mjs";
import { t as Checkbox } from "./_ssr/checkbox-6tk8M60A.mjs";
import { a as DialogTitle, i as DialogHeader, n as DialogContent, r as DialogDescription, t as Dialog } from "./_ssr/dialog-C5iSlMg8.mjs";
import { t as Label } from "./_ssr/label-Dne-7Ls_.mjs";
import { i as Trigger, n as Portal, r as Root2, t as Content2 } from "./_libs/@radix-ui/react-popover+[...].mjs";
import { a as SelectValue, i as SelectTrigger, n as SelectContent, r as SelectItem, t as Select } from "./_ssr/select-BLDvKdCP.mjs";
import { t as PinPad } from "./_ssr/PinPad-BjdrR5wt.mjs";
import { t as Logo } from "./_ssr/Logo-Deurger5.mjs";
import { t as useNow } from "./_ssr/use-now-gj5Z5d7i.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_authenticated-B0sWPfz6.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var Popover = Root2;
var PopoverTrigger = Trigger;
var PopoverContent = import_react.forwardRef(({ className, align = "center", sideOffset = 4, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Portal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Content2, {
	ref,
	align,
	sideOffset,
	className: cn("z-50 w-72 rounded-md border bg-popover p-4 text-popover-foreground shadow-md outline-none data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 origin-(--radix-popover-content-transform-origin)", className),
	...props
}) }));
PopoverContent.displayName = Content2.displayName;
/** Sign-out is never a bare button: each role sees what it must hand over before leaving. */
function LogoutDialog({ open, onOpenChange }) {
	const staff = useStaff();
	const signOut = useSession((s) => s.signOut);
	const navigate = useNavigate();
	const leave = () => {
		dispatch({
			type: "audit/log",
			kind: "SESION",
			detail: `Salida de ${staff.name} (${ROLE_LABEL[staff.role]})`
		});
		onOpenChange(false);
		signOut();
		navigate({ to: "/" });
	};
	const props = {
		staff,
		leave,
		close: () => onOpenChange(false)
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		open,
		onOpenChange,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
			className: "max-h-[90vh] max-w-lg overflow-auto",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogTitle, {
					className: "text-xl",
					children: ["Antes de salir, ", staff.name.split(" ")[0]]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogDescription, { children: [ROLE_LABEL[staff.role], " · revisa tu estación antes de cerrar sesión."] })] }),
				staff.role === "MESERO" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WaiterExit, { ...props }),
				staff.role === "CAJERO" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CashierExit, { ...props }),
				staff.role === "COCINA" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StationExit, {
					...props,
					station: "COCINA"
				}),
				staff.role === "BARMAN" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StationExit, {
					...props,
					station: "BARRA"
				}),
				staff.role === "INVENTARIO" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StockExit, { ...props }),
				staff.role === "ADMIN" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdminExit, { ...props }),
				staff.role === "HOSTESS" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HostExit, { ...props })
			]
		})
	});
}
function Stat({ label, value }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-lg border bg-muted/50 p-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-xs text-muted-foreground",
			children: label
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "num mt-1 text-lg font-bold",
			children: value
		})]
	});
}
function Check$1({ ok, icon: Icon = ok ? CircleCheck : TriangleAlert, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
		className: `flex items-start gap-3 rounded-lg border p-3 text-sm ${ok ? "bg-card" : "border-warning bg-warning/15"}`,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: `mt-0.5 size-5 shrink-0 ${ok ? "text-success" : "text-foreground"}` }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children })]
	});
}
function ExitButton({ onClick, disabled = false, children = "Cerrar sesión" }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
		className: "h-12 w-full text-base font-semibold",
		onClick,
		disabled,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogOut, {}),
			" ",
			children
		]
	});
}
function WaiterExit({ staff, leave }) {
	const tables = useDomain((d) => d.tables);
	const orders = useDomain((d) => d.orders);
	const allStaff = useDomain((d) => d.staff);
	const [target, setTarget] = (0, import_react.useState)("");
	const open = tables.filter((t) => t.waiterId === staff.id && t.orderId !== null);
	const mine = orders.filter((o) => o.waiterId === staff.id && o.status === "PAGADA");
	const others = allStaff.filter((s) => s.role === "MESERO" && s.id !== staff.id);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-3 gap-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
						label: "Mesas atendidas",
						value: String(mine.length)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
						label: "Total vendido",
						value: money(mine.reduce((s, o) => s + orderTotals(o).total, 0))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
						label: "Propinas",
						value: money(mine.reduce((s, o) => s + o.tip, 0))
					})
				]
			}),
			open.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-3 rounded-lg border border-warning bg-warning/15 p-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "flex items-start gap-2 text-sm font-medium",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "mt-0.5 size-5 shrink-0" }),
							"Tienes ",
							open.length,
							" ",
							open.length === 1 ? "mesa abierta" : "mesas abiertas",
							" (",
							open.map((t) => t.name).join(", "),
							"). No puedes salir hasta entregarlas."
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
						htmlFor: "transfer",
						children: "Transferir mesas a otro mesero en turno"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
						value: target,
						onValueChange: setTarget,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
							id: "transfer",
							className: "h-12 bg-card",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: "Elige a quién se las pasas" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: others.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
							value: s.id,
							children: s.name
						}, s.id)) })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "secondary",
						className: "h-12 w-full border",
						disabled: !target,
						onClick: () => dispatch({
							type: "table/transferAll",
							fromWaiterId: staff.id,
							toWaiterId: target
						}),
						children: "Transferir mesas"
					})
				]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check$1, {
				ok: true,
				children: "No tienes mesas abiertas ni comandas activas."
			}) }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExitButton, {
				onClick: leave,
				disabled: open.length > 0
			})
		]
	});
}
function CashierExit({ staff, leave, close }) {
	const shift = useDomain((d) => d.shifts.find((s) => s.status === "ABIERTO"));
	const lock = useSession((s) => s.lock);
	const navigate = useNavigate();
	const option = "touch flex w-full items-start gap-3 rounded-xl border p-4 text-left transition-colors hover:bg-accent";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
			type: "button",
			className: option,
			onClick: () => {
				close();
				lock();
			},
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "mt-0.5 size-6 shrink-0 text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "block font-display font-bold",
				children: "Bloquear terminal temporalmente"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-sm text-muted-foreground",
				children: "El turno de caja sigue abierto. Al regresar se pide tu PIN."
			})] })]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
			type: "button",
			className: option,
			onClick: () => {
				if (!shift) return leave();
				close();
				navigate({ to: "/corte" });
			},
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogOut, { className: "mt-0.5 size-6 shrink-0 text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "block font-display font-bold",
				children: "Finalizar turno y salir"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-sm text-muted-foreground",
				children: shift ? `Hay una caja abierta${shift.cashierId === staff.id ? " a tu nombre" : ""}: primero se hace el cierre de caja (Corte X / Z).` : "No hay caja abierta. Puedes salir directamente."
			})] })]
		})]
	});
}
function StationExit({ leave, station }) {
	const orders = useDomain((d) => d.orders);
	const pending = orders.filter((o) => o.status === "ABIERTA" && inPrep(o, station).length > 0);
	const items = pending.reduce((s, o) => s + inPrep(o, station).length, 0);
	const avg = avgPrepMinutes({ orders }, station);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-2 gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
					label: "Comandas en preparación",
					value: String(pending.length)
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
					label: "Tiempo promedio hoy",
					value: avg === null ? "—" : `${avg.toFixed(1)} min`
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check$1, {
				ok: pending.length === 0,
				children: pending.length === 0 ? "Estación limpia: no quedan pedidos sin despachar." : `Quedan ${items} ${items === 1 ? "pedido" : "pedidos"} sin despachar (${pending.map((o) => o.label).join(", ")}). Avisa al siguiente turno antes de irte.`
			}) }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExitButton, {
				onClick: leave,
				children: pending.length === 0 ? "Cerrar sesión" : "Relevar turno y salir"
			})
		]
	});
}
function StockExit({ leave, close }) {
	const drafts = useDomain((d) => d.purchaseOrders).filter((p) => p.status === "BORRADOR");
	const [confirm, setConfirm] = (0, import_react.useState)(false);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-4",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
			className: "space-y-2",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check$1, {
				ok: drafts.length === 0,
				children: drafts.length === 0 ? "No hay órdenes de compra en borrador." : `Tienes ${drafts.length} ${drafts.length === 1 ? "orden de compra" : "órdenes de compra"} en borrador sin enviar (${drafts.map((p) => p.supplier).join(", ")}).`
			})
		}), drafts.length > 0 && !confirm ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid gap-2 sm:grid-cols-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				className: "h-12",
				onClick: close,
				children: "Volver a revisar"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				variant: "outline",
				className: "h-12",
				onClick: () => setConfirm(true),
				children: "Salir de todos modos"
			})]
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExitButton, {
			onClick: leave,
			children: drafts.length > 0 ? "Sí, salir y dejar borradores" : "Cerrar sesión"
		})]
	});
}
function AdminExit({ leave }) {
	const openShifts = useDomain((d) => d.shifts.filter((s) => s.status === "ABIERTO").length);
	const critical = useDomain((d) => d.ingredients).filter((i) => stockLevel(i) === "CRITICO");
	const voids = useDomain((d) => d.audit.filter((a) => a.kind === "ANULACION").length);
	const [others, setOthers] = (0, import_react.useState)(false);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "font-display font-bold",
				children: "Checklist ejecutivo de seguridad"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
				className: "space-y-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check$1, {
						ok: openShifts === 0,
						children: openShifts === 0 ? "Todas las cajas están cerradas." : `${openShifts} ${openShifts === 1 ? "caja permanece abierta" : "cajas permanecen abiertas"}.`
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check$1, {
						ok: critical.length === 0,
						children: critical.length === 0 ? "Sin alertas críticas de stock para mañana." : `Stock crítico para mañana: ${critical.map((i) => i.name).join(", ")}.`
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check$1, {
						ok: voids === 0,
						children: voids === 0 ? "Sin anulaciones registradas hoy." : `${voids} ${voids === 1 ? "anulación registrada" : "anulaciones registradas"} hoy.`
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-3 rounded-lg border p-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
					id: "others",
					checked: others,
					onCheckedChange: (v) => setOthers(v === true),
					className: "size-5"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
					htmlFor: "others",
					className: "leading-snug",
					children: "Cerrar las sesiones activas en otras terminales"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs text-muted-foreground",
				children: "Tu salida queda registrada en la bitácora de auditoría."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExitButton, { onClick: () => {
				if (others) signOutOtherTerminals();
				leave();
			} })
		]
	});
}
function HostExit({ leave }) {
	const reserved = useDomain((d) => d.tables).filter((t) => t.status === "RESERVADA");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-4",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check$1, {
			ok: reserved.length === 0,
			children: reserved.length === 0 ? "No quedan reservas pendientes por recibir." : `Quedan ${reserved.length} ${reserved.length === 1 ? "reserva" : "reservas"} por recibir: ${reserved.map((t) => `${t.reservation?.name ?? t.name} (${t.reservation?.time ?? ""})`).join(", ")}.`
		}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExitButton, { onClick: leave })]
	});
}
var ICONS = {
	"/comedor": UtensilsCrossed,
	"/cocina": ChefHat,
	"/barra": Martini,
	"/caja": Wallet,
	"/inventario": Boxes,
	"/admin": LayoutDashboard
};
function AppShell({ children }) {
	const staff = useStaff();
	const locked = useSession((s) => s.locked);
	const unlock = useSession((s) => s.unlock);
	const [leaving, setLeaving] = (0, import_react.useState)(false);
	const modules = modulesFor(staff.role);
	const now = useNow(15e3);
	(0, import_react.useEffect)(() => {
		const root = document.documentElement;
		root.classList.toggle("dark", usesDarkStation(staff.role));
		return () => root.classList.remove("dark");
	}, [staff.role]);
	if (locked) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex min-h-screen flex-col items-center justify-center gap-6 bg-background px-5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Logo, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "text-center",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-2xl font-bold",
					children: "Terminal bloqueada"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-1 text-muted-foreground",
					children: [staff.name, ", tu turno de caja sigue abierto. Escribe tu PIN para continuar."]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PinPad, { onTry: (pin) => {
				if (pin !== staff.pin) return false;
				unlock();
				return true;
			} })
		]
	});
	const link = "touch flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-foreground";
	const active = "bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex min-h-screen bg-background",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
				className: "sticky top-0 hidden h-screen w-56 shrink-0 flex-col border-r bg-card p-3 md:flex",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Logo, { className: "px-2 py-3" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
						className: "mt-4 flex flex-1 flex-col gap-1",
						"aria-label": "Módulos",
						children: modules.map((m) => {
							const Icon = ICONS[m.path];
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to: m.path,
								className: link,
								activeProps: { className: active },
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "size-5 shrink-0" }),
									" ",
									m.label
								]
							}, m.path);
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						className: link,
						onClick: () => setLeaving(true),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogOut, { className: "size-5 shrink-0" }), " Salir"]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex min-w-0 flex-1 flex-col",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
						className: "sticky top-0 z-30 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 border-b bg-card/95 px-4 py-2 backdrop-blur",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex min-w-0 items-center gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Logo, {
								compact: true,
								className: "md:hidden"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "truncate font-display text-base font-bold",
									children: staff.name
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "truncate text-xs text-muted-foreground",
									children: ROLE_LABEL[staff.role]
								})]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex shrink-0 items-center gap-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "num hidden text-sm text-muted-foreground sm:inline",
									children: clock(now)
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Notices, { staffId: staff.id }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setLeaving(true),
									className: "touch inline-flex items-center justify-center gap-2 rounded-lg border px-3 text-sm font-medium hover:bg-accent md:hidden",
									"aria-label": "Salir",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogOut, { className: "size-5" })
								})
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
						className: "min-w-0 flex-1 p-4 pb-24 md:p-6 md:pb-6",
						children
					}),
					modules.length > 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
						className: "fixed inset-x-0 bottom-0 z-30 flex border-t bg-card md:hidden",
						"aria-label": "Módulos",
						children: modules.map((m) => {
							const Icon = ICONS[m.path];
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to: m.path,
								className: "flex min-h-14 flex-1 flex-col items-center justify-center gap-0.5 text-[11px] font-medium text-muted-foreground",
								activeProps: { className: "text-primary" },
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "size-5" }),
									" ",
									m.label
								]
							}, m.path);
						})
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogoutDialog, {
				open: leaving,
				onOpenChange: setLeaving
			})
		]
	});
}
function Notices({ staffId }) {
	const mine = useDomain((d) => d.notices).filter((n) => n.to === staffId);
	const unread = mine.filter((n) => !n.read);
	const seen = (0, import_react.useRef)(null);
	const latest = unread[0];
	(0, import_react.useEffect)(() => {
		if (latest && seen.current !== latest.id) {
			if (seen.current !== null || Date.now() - latest.at < 5e3) toast(latest.text, { icon: "🔔" });
			seen.current = latest.id;
		}
	}, [latest]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Popover, {
		onOpenChange: (open) => !open && unread.length > 0 && dispatch({
			type: "notice/readAll",
			staffId
		}),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PopoverTrigger, {
			asChild: true,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				className: "touch relative inline-flex items-center justify-center rounded-lg border hover:bg-accent",
				"aria-label": `Avisos: ${unread.length} sin leer`,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bell, { className: "size-5" }), unread.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "num absolute -top-1 -right-1 flex size-5 items-center justify-center rounded-full bg-crimson text-[11px] font-bold text-crimson-foreground",
					children: unread.length
				})]
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(PopoverContent, {
			align: "end",
			className: "w-80 p-0",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "border-b px-4 py-3 font-display font-bold",
				children: "Avisos"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
				className: "max-h-80 overflow-auto",
				children: [mine.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
					className: "px-4 py-6 text-center text-sm text-muted-foreground",
					children: "Sin avisos por ahora."
				}), mine.slice(0, 12).map((n) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "flex items-start justify-between gap-3 border-b px-4 py-3 text-sm last:border-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: n.read ? "text-muted-foreground" : "font-medium",
						children: n.text
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "num shrink-0 text-xs text-muted-foreground",
						children: clock(n.at)
					})]
				}, n.id))]
			})]
		})]
	});
}
function Authenticated() {
	if (!useSession((s) => s.staff)) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Navigate, { to: "/" });
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {}) });
}
//#endregion
export { Authenticated as component };
