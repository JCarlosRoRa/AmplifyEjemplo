import { r as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { x as useNavigate, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { M as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { o as useSession, s as useStaff, t as ROLE_LABEL } from "./session-Xua_P8F0.mjs";
import { E as useDomain, _ as shiftSummary, c as dispatch, g as round2, m as orderTotals, o as cn, p as money, s as difference } from "./store--fQOkvEe.mjs";
import { t as Button } from "./button-OFGg0TVo.mjs";
import { D as EyeOff, a as TriangleAlert, j as CircleCheck, y as Lock } from "../_libs/lucide-react.mjs";
import { t as Label } from "./label-Dne-7Ls_.mjs";
import { t as Input } from "./input-CWkm8BpH.mjs";
import { a as AlertDialogDescription, c as AlertDialogTitle, i as AlertDialogContent, n as AlertDialogAction, o as AlertDialogFooter, r as AlertDialogCancel, s as AlertDialogHeader, t as AlertDialog, u as ShiftReport } from "./CashierScreen-CaqQyWqs.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/corte-G1uZTPbL.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var Textarea = import_react.forwardRef(({ className, ...props }, ref) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
		className: cn("flex min-h-[60px] w-full rounded-md border border-input bg-transparent px-3 py-2 text-base shadow-sm placeholder:text-muted-foreground focus-visible:outline-hidden focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 md:text-sm", className),
		ref,
		...props
	});
});
Textarea.displayName = "Textarea";
var BILLS = [
	1e3,
	500,
	200,
	100,
	50,
	20
];
var COINS = [
	20,
	10,
	5,
	2,
	1,
	.5
];
var amount = (v) => {
	const n = Number.parseFloat(v);
	return Number.isFinite(n) && n > 0 ? round2(n) : 0;
};
var pieces = (v) => {
	const n = Number.parseInt(v, 10);
	return Number.isFinite(n) && n > 0 ? n : 0;
};
function ClosingScreen() {
	const me = useStaff();
	const signOut = useSession((s) => s.signOut);
	const navigate = useNavigate();
	const shifts = useDomain((d) => d.shifts);
	const orders = useDomain((d) => d.orders);
	const [step, setStep] = (0, import_react.useState)("inicio");
	const [closedId, setClosedId] = (0, import_react.useState)(null);
	const [counts, setCounts] = (0, import_react.useState)({});
	const [card, setCard] = (0, import_react.useState)("");
	const [transfer, setTransfer] = (0, import_react.useState)("");
	const [note, setNote] = (0, import_react.useState)("");
	const [confirming, setConfirming] = (0, import_react.useState)(false);
	const closed = shifts.find((s) => s.id === closedId);
	const shift = shifts.find((s) => s.status === "ABIERTO");
	const leave = () => {
		dispatch({
			type: "audit/log",
			kind: "SESION",
			detail: `Salida de ${me.name} (${ROLE_LABEL[me.role]}) tras cierre de caja`
		});
		signOut();
		navigate({ to: "/" });
	};
	if (closed) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-md space-y-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-3 rounded-xl border border-success bg-success/10 p-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "size-6 shrink-0 text-success" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-xl font-bold",
					children: "Turno cerrado"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted-foreground",
					children: "Las cuentas de este turno quedaron bloqueadas."
				})] })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShiftReport, {
				shift: closed,
				title: "Corte Z · cierre definitivo"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				className: "h-12 w-full text-base font-semibold",
				onClick: leave,
				children: "Cerrar sesión"
			})
		]
	});
	if (!shift) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-md py-16 text-center",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-xl font-bold",
				children: "No hay una caja abierta"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-muted-foreground",
				children: "Abre un turno en Caja para poder hacer un corte."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				asChild: true,
				className: "mt-4 h-12",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/caja",
					children: "Ir a Caja"
				})
			})
		]
	});
	const summary = shiftSummary({ orders }, shift);
	const openAccounts = orders.filter((o) => o.status === "ABIERTA" && orderTotals(o).subtotal > 0).length;
	const countedCash = round2([...BILLS.map((d) => [`b${d}`, d]), ...COINS.map((d) => [`m${d}`, d])].reduce((s, [k, d]) => s + pieces(counts[k] ?? "") * d, 0));
	const rows = [
		{
			label: "Efectivo",
			counted: countedCash,
			expected: summary.expectedCash
		},
		{
			label: "Tarjeta (vouchers)",
			counted: amount(card),
			expected: summary.expectedCard
		},
		{
			label: "Transferencias",
			counted: amount(transfer),
			expected: summary.expectedTransfer
		}
	];
	const mismatch = rows.some((r) => difference(r.counted, r.expected) !== 0);
	const tips = round2(summary.tips.EFECTIVO + summary.tips.TARJETA + summary.tips.TRANSFERENCIA);
	const denom = (key, value) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "grid grid-cols-[4.5rem_minmax(0,1fr)_6rem] items-center gap-2",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
				htmlFor: key,
				className: "num",
				children: money(value)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
				id: key,
				inputMode: "numeric",
				placeholder: "0",
				className: "num h-12 text-right",
				value: counts[key] ?? "",
				onChange: (e) => setCounts((c) => ({
					...c,
					[key]: e.target.value
				}))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "num text-right text-sm text-muted-foreground",
				children: money(pieces(counts[key] ?? "") * value)
			})
		]
	}, key);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-3xl space-y-5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-2xl font-bold",
				children: "Cierre de caja"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
				className: "mt-2 flex gap-2 text-sm",
				children: [
					"inicio",
					"conteo",
					"conciliacion"
				].map((s, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: cn("rounded-full border px-3 py-1", step === s ? "border-primary bg-primary font-semibold text-primary-foreground" : "bg-card text-muted-foreground"),
					children: [
						i + 1,
						". ",
						s === "inicio" ? "Tipo de corte" : s === "conteo" ? "Arqueo ciego" : "Conciliación"
					]
				}, s))
			})] }),
			step === "inicio" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-5 md:grid-cols-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "space-y-3 rounded-xl border bg-card p-5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-lg font-bold",
							children: "Corte X · parcial"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-muted-foreground",
							children: "Informe del turno hasta ahora, para un cambio de turno. No cierra nada ni reinicia acumulados."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShiftReport, {
							shift,
							title: "Corte X · parcial"
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "space-y-3 rounded-xl border bg-card p-5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-lg font-bold",
							children: "Corte Z · cierre definitivo"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-muted-foreground",
							children: "Cuentas el dinero sin ver lo que espera el sistema; después se compara al centavo y el turno queda bloqueado."
						}),
						openAccounts > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "flex items-start gap-2 rounded-lg border border-warning bg-warning/20 p-3 text-sm",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "mt-0.5 size-5 shrink-0" }),
								"Quedan ",
								openAccounts,
								" ",
								openAccounts === 1 ? "cuenta abierta" : "cuentas abiertas",
								" sin cobrar. No entran en este cierre."
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							className: "h-12 w-full text-base font-semibold",
							onClick: () => setStep("conteo"),
							children: "Iniciar Corte Z"
						})
					]
				})]
			}),
			step === "conteo" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "space-y-5 rounded-xl border bg-card p-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "flex items-start gap-2 rounded-lg bg-muted p-3 text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(EyeOff, { className: "mt-0.5 size-5 shrink-0" }), "Arqueo ciego: cuenta lo que hay físicamente. Las propinas se cuentan aparte; no las incluyas."]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid gap-6 md:grid-cols-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", {
							className: "space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("legend", {
								className: "mb-2 font-display font-bold",
								children: "Billetes"
							}), BILLS.map((d) => denom(`b${d}`, d))]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", {
							className: "space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("legend", {
								className: "mb-2 font-display font-bold",
								children: "Monedas"
							}), COINS.map((d) => denom(`m${d}`, d))]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "flex items-baseline justify-between border-t pt-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-semibold",
							children: "Efectivo contado"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "num text-2xl font-bold",
							children: money(countedCash)
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid gap-4 sm:grid-cols-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "vouchers",
								children: "Total de vouchers de terminal"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: "vouchers",
								inputMode: "decimal",
								placeholder: "0.00",
								className: "num h-12 text-right",
								value: card,
								onChange: (e) => setCard(e.target.value)
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "transfers",
								children: "Total de transferencias"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: "transfers",
								inputMode: "decimal",
								placeholder: "0.00",
								className: "num h-12 text-right",
								value: transfer,
								onChange: (e) => setTransfer(e.target.value)
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid gap-2 sm:grid-cols-[auto_minmax(0,1fr)]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "outline",
							className: "h-12",
							onClick: () => setStep("inicio"),
							children: "Atrás"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							className: "h-12 text-base font-semibold",
							onClick: () => setStep("conciliacion"),
							children: "Terminar conteo y comparar"
						})]
					})
				]
			}),
			step === "conciliacion" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "space-y-5 rounded-xl border bg-card p-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "overflow-x-auto",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
							className: "w-full text-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
								className: "border-b text-left text-muted-foreground",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "py-2 font-medium",
										children: "Concepto"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "py-2 text-right font-medium",
										children: "Contado"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "py-2 text-right font-medium",
										children: "Esperado"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "py-2 text-right font-medium",
										children: "Diferencia"
									})
								]
							}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: rows.map((r) => {
								const diff = difference(r.counted, r.expected);
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
									className: "border-b last:border-0",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "py-3 font-medium",
											children: r.label
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "num py-3 text-right",
											children: money(r.counted)
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "num py-3 text-right",
											children: money(r.expected)
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "py-3 text-right",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: cn("num inline-block rounded-md px-2 py-1 font-bold", diff === 0 ? "bg-success/15" : diff > 0 ? "bg-warning/30" : "danger-zone"),
												children: diff === 0 ? "Cuadra" : `${diff > 0 ? "Sobrante" : "Faltante"} ${money(Math.abs(diff))}`
											})
										})
									]
								}, r.label);
							}) })]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-xs text-muted-foreground",
						children: [
							"Efectivo esperado = fondo inicial ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "num",
								children: money(shift.openingFloat)
							}),
							" + ventas en efectivo ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "num",
								children: money(summary.sales.EFECTIVO)
							}),
							" + entradas ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "num",
								children: money(summary.entradas)
							}),
							" − salidas de caja chica ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "num",
								children: money(summary.salidas)
							}),
							" − devoluciones ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "num",
								children: money(summary.devoluciones)
							}),
							"."
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "flex items-center justify-between rounded-lg border p-3 text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Propinas por repartir" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "num text-lg font-bold",
							children: money(tips)
						})]
					}),
					mismatch ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Label, {
							htmlFor: "note",
							className: "flex items-center gap-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "size-4" }), " Justificación del descuadre (obligatoria)"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
							id: "note",
							rows: 3,
							value: note,
							onChange: (e) => setNote(e.target.value),
							placeholder: "Explica el sobrante o faltante"
						})]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "flex items-center gap-2 text-sm font-medium",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "size-5 text-success" }), " Todo cuadra al centavo."]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid gap-2 sm:grid-cols-[auto_minmax(0,1fr)]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "outline",
							className: "h-12",
							onClick: () => setStep("conteo"),
							children: "Volver a contar"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							className: "h-12 text-base font-semibold",
							disabled: mismatch && note.trim().length < 5,
							onClick: () => setConfirming(true),
							children: "Cerrar turno"
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialog, {
				open: confirming,
				onOpenChange: setConfirming,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogTitle, { children: "¿Cerrar el turno definitivamente?" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogDescription, { children: "El Corte Z bloquea las cuentas del turno y no se puede reabrir desde caja." })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogFooter, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogCancel, {
					className: "h-12",
					children: "Todavía no"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogAction, {
					className: "h-12",
					onClick: () => {
						dispatch({
							type: "shift/close",
							shiftId: shift.id,
							closing: {
								at: Date.now(),
								countedCash,
								countedCard: amount(card),
								countedTransfer: amount(transfer),
								expectedCash: summary.expectedCash,
								expectedCard: summary.expectedCard,
								expectedTransfer: summary.expectedTransfer,
								note: mismatch ? note.trim() : "",
								tips
							}
						});
						setClosedId(shift.id);
					},
					children: "Sí, cerrar turno"
				})] })] })
			})
		]
	});
}
var SplitComponent = ClosingScreen;
//#endregion
export { SplitComponent as component };
