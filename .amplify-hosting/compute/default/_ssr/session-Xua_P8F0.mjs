import { K as redirect } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as create } from "../_libs/zustand.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/session-Xua_P8F0.js
var ROLE_LABEL = {
	ADMIN: "Administrador",
	CAJERO: "Cajero",
	MESERO: "Mesero",
	COCINA: "Cocina",
	BARMAN: "Barman",
	HOSTESS: "Hostess",
	INVENTARIO: "Inventario"
};
/** Single source of truth for which role may open which module. */
var MODULES = [
	{
		path: "/comedor",
		label: "Comedor",
		roles: [
			"ADMIN",
			"MESERO",
			"HOSTESS"
		]
	},
	{
		path: "/cocina",
		label: "Cocina",
		roles: ["ADMIN", "COCINA"]
	},
	{
		path: "/barra",
		label: "Barra",
		roles: ["ADMIN", "BARMAN"]
	},
	{
		path: "/caja",
		label: "Caja",
		roles: ["ADMIN", "CAJERO"]
	},
	{
		path: "/inventario",
		label: "Inventario",
		roles: ["ADMIN", "INVENTARIO"]
	},
	{
		path: "/admin",
		label: "Panel",
		roles: ["ADMIN"]
	}
];
/** Screens reached from inside a module rather than from the navigation. */
var SUB_SCREENS = {
	"/comanda": [
		"ADMIN",
		"MESERO",
		"BARMAN"
	],
	"/corte": ["ADMIN", "CAJERO"]
};
function canAccess(role, path) {
	const mod = MODULES.find((m) => m.path === path);
	const roles = mod ? mod.roles : SUB_SCREENS[path];
	return roles ? roles.includes(role) : false;
}
function modulesFor(role) {
	return MODULES.filter((m) => m.roles.includes(role));
}
function homeFor(role) {
	return {
		ADMIN: "/admin",
		CAJERO: "/caja",
		MESERO: "/comedor",
		COCINA: "/cocina",
		BARMAN: "/barra",
		HOSTESS: "/comedor",
		INVENTARIO: "/inventario"
	}[role];
}
/** Kitchen and bar screens run dark: low light, long exposure. */
function usesDarkStation(role) {
	return role === "COCINA" || role === "BARMAN";
}
var useSession = create()((set) => ({
	staff: null,
	locked: false,
	signIn: (staff) => set({
		staff,
		locked: false
	}),
	signOut: () => set({
		staff: null,
		locked: false
	}),
	lock: () => set({ locked: true }),
	unlock: () => set({ locked: false })
}));
/** Route guard for beforeLoad: no session goes to the access screen, wrong role to that role's home. */
function guard(path) {
	const staff = useSession.getState().staff;
	if (!staff) throw redirect({ to: "/" });
	if (!canAccess(staff.role, path)) throw redirect({ to: homeFor(staff.role) });
}
/** Hook for screens under the guard, where a session always exists. */
function useStaff() {
	const staff = useSession((s) => s.staff);
	if (!staff) throw new Error("Sesión no iniciada");
	return staff;
}
//#endregion
export { modulesFor as a, usesDarkStation as c, homeFor as i, canAccess as n, useSession as o, guard as r, useStaff as s, ROLE_LABEL as t };
