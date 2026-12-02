import { r as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { b as Navigate, x as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { M as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { i as homeFor, o as useSession, t as ROLE_LABEL } from "./session-Xua_P8F0.mjs";
import { c as dispatch, r as bootDomain, t as STAFF } from "./store--fQOkvEe.mjs";
import { t as Button } from "./button-OFGg0TVo.mjs";
import { T as Flame, _ as Mail, w as KeyRound } from "../_libs/lucide-react.mjs";
import { t as Label } from "./label-Dne-7Ls_.mjs";
import { t as PinPad } from "./PinPad-BjdrR5wt.mjs";
import { t as Logo } from "./Logo-Deurger5.mjs";
import { t as Input } from "./input-CWkm8BpH.mjs";
import { i as TabsTrigger, n as TabsContent, r as TabsList, t as Tabs } from "./tabs-B0nsWvTM.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-DD_izlOH.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Access() {
	const staff = useSession((s) => s.staff);
	const signIn = useSession((s) => s.signIn);
	const navigate = useNavigate();
	const [email, setEmail] = (0, import_react.useState)("");
	const [password, setPassword] = (0, import_react.useState)("");
	const [formError, setFormError] = (0, import_react.useState)("");
	const [ready, setReady] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		bootDomain();
		setReady(true);
	}, []);
	if (staff) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Navigate, { to: homeFor(staff.role) });
	const enter = (who) => {
		signIn(who);
		dispatch({
			type: "audit/log",
			kind: "SESION",
			detail: `Entrada de ${who.name} (${ROLE_LABEL[who.role]})`
		});
		navigate({ to: homeFor(who.role) });
	};
	const tryPin = (pin) => {
		const who = STAFF.find((s) => s.pin === pin);
		if (!who) return false;
		enter(who);
		return true;
	};
	const submit = (e) => {
		e.preventDefault();
		const who = STAFF.find((s) => s.email !== null && s.email === email.trim().toLowerCase() && s.password === password);
		if (!who) return setFormError("Correo o contraseña incorrectos.");
		enter(who);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		"data-ready": ready,
		className: "grid min-h-screen lg:grid-cols-[1.1fr_1fr]",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "relative hidden overflow-hidden bg-ember p-12 text-ember-foreground lg:flex lg:flex-col lg:justify-between",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "absolute inset-0",
					style: { backgroundImage: "var(--gradient-ember)" },
					"aria-hidden": "true"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Logo, { className: "relative" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative max-w-lg",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mb-4 inline-flex items-center gap-2 rounded-full border border-ember-foreground/20 px-3 py-1 text-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flame, { className: "size-4 text-primary-glow" }), " Culinary & Hospitality ERP"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "text-5xl leading-[1.05] font-extrabold",
							children: "Del comedor a la caja, todo el servicio al mismo fuego."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-5 text-lg text-ember-foreground/75",
							children: "Una comanda mueve mesa, cocina, barra, inventario y caja al mismo tiempo."
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "relative text-sm text-ember-foreground/60",
					children: "Comedor · Comandas · Cocina · Barra · Caja · Inventario"
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "flex flex-col items-center justify-center px-5 py-10",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "w-full max-w-md",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Logo, { className: "mb-8 lg:hidden" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-2xl font-bold",
						children: "Abre tu estación"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-muted-foreground",
						children: "PIN para el piso; correo para gerencia y almacén."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Tabs, {
						defaultValue: "pin",
						className: "mt-6",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsList, {
								className: "grid h-12 w-full grid-cols-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsTrigger, {
									value: "pin",
									className: "h-10 gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KeyRound, { className: "size-4" }), " PIN rápido"]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsTrigger, {
									value: "correo",
									className: "h-10 gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, { className: "size-4" }), " Correo"]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
								value: "pin",
								className: "pt-4",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PinPad, { onTry: tryPin })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
								value: "correo",
								className: "pt-6",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
									onSubmit: submit,
									className: "space-y-4",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "space-y-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
												htmlFor: "email",
												children: "Correo corporativo"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
												id: "email",
												type: "email",
												autoComplete: "username",
												className: "h-12",
												value: email,
												onChange: (e) => setEmail(e.target.value),
												required: true
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "space-y-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
												htmlFor: "password",
												children: "Contraseña"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
												id: "password",
												type: "password",
												autoComplete: "current-password",
												className: "h-12",
												value: password,
												onChange: (e) => setPassword(e.target.value),
												required: true
											})]
										}),
										formError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											role: "alert",
											className: "danger-zone rounded-md px-3 py-2 text-sm font-medium",
											children: formError
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											type: "submit",
											className: "h-12 w-full text-base font-semibold",
											children: "Entrar"
										})
									]
								})
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-8 rounded-xl border bg-card p-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm font-semibold",
								children: "Personal de ejemplo"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "mt-2 grid grid-cols-2 gap-x-4 gap-y-1 text-sm text-muted-foreground",
								children: STAFF.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: "flex justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "truncate",
										children: ROLE_LABEL[s.role]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "num text-foreground",
										children: s.pin
									})]
								}, s.id))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-3 text-xs text-muted-foreground",
								children: "Correo: admin@brasaos.mx o almacen@brasaos.mx · contraseña brasa123"
							})
						]
					})
				]
			})
		})]
	});
}
//#endregion
export { Access as component };
