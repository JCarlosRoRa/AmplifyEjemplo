import { t as create } from "../_libs/zustand.mjs";
import { o as useSession } from "./session-Xua_P8F0.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { n as clsx } from "../_libs/class-variance-authority+clsx.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
import { t as produce } from "../_libs/immer.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/store--fQOkvEe.js
function cn(...inputs) {
	return twMerge(clsx(inputs));
}
var round2 = (n) => Math.round((n + Number.EPSILON) * 100) / 100;
/** Items that count towards the bill: everything already sent to a station. */
var billable = (o) => o.items.filter((i) => i.status !== "BORRADOR");
var lineTotal = (i) => (i.price + i.extrasTotal) * i.qty;
function orderTotals(o) {
	const subtotal = round2(billable(o).reduce((s, i) => s + lineTotal(i), 0));
	const discount = round2(subtotal * o.discountPct / 100);
	return {
		subtotal,
		discount,
		total: round2(subtotal - discount)
	};
}
/** Splits a total into n parts that add up exactly, giving leftover cents to the first parts. */
function splitEqual(total, parts) {
	const n = Math.max(1, Math.floor(parts));
	const cents = Math.round(total * 100);
	const base = Math.floor(cents / n);
	const extra = cents - base * n;
	return Array.from({ length: n }, (_, i) => (base + (i < extra ? 1 : 0)) / 100);
}
function splitBySeat(o) {
	const bySeat = /* @__PURE__ */ new Map();
	for (const i of billable(o)) bySeat.set(i.seat, (bySeat.get(i.seat) ?? 0) + lineTotal(i));
	const factor = 1 - o.discountPct / 100;
	return [...bySeat.entries()].sort((a, b) => a[0] - b[0]).map(([seat, amount]) => ({
		seat,
		amount: round2(amount * factor)
	}));
}
function changeDue(cashReceived, cashOwed) {
	return round2(Math.max(0, cashReceived - cashOwed));
}
/**
* Cash expected in the drawer = opening float + cash sales − petty cash outs − refunds
* (+ cash put in). Tips are kept apart: they are handed out, not sales.
*/
function expectedCash(input) {
	return round2(input.openingFloat + input.cashSales + (input.entradas ?? 0) - input.salidas - input.devoluciones);
}
function shiftSummary(d, shift) {
	const sales = {
		EFECTIVO: 0,
		TARJETA: 0,
		TRANSFERENCIA: 0
	};
	const tips = {
		EFECTIVO: 0,
		TARJETA: 0,
		TRANSFERENCIA: 0
	};
	let closedOrders = 0;
	for (const o of d.orders) {
		if (o.shiftId !== shift.id || o.status !== "PAGADA") continue;
		closedOrders += 1;
		for (const p of o.payments) sales[p.method] = round2(sales[p.method] + p.amount);
		if (o.tipMethod) tips[o.tipMethod] = round2(tips[o.tipMethod] + o.tip);
	}
	const sum = (kind) => round2(shift.movements.filter((m) => m.kind === kind).reduce((s, m) => s + m.amount, 0));
	const entradas = sum("ENTRADA");
	const salidas = sum("SALIDA");
	const devoluciones = sum("DEVOLUCION");
	return {
		sales,
		tips,
		entradas,
		salidas,
		devoluciones,
		closedOrders,
		expectedCash: expectedCash({
			openingFloat: shift.openingFloat,
			cashSales: sales.EFECTIVO,
			salidas,
			devoluciones,
			entradas
		}),
		expectedCard: round2(sales.TARJETA + tips.TARJETA),
		expectedTransfer: round2(sales.TRANSFERENCIA + tips.TRANSFERENCIA)
	};
}
/** Positive = sobrante, negative = faltante. */
var difference = (counted, expected) => round2(counted - expected);
var stockOf = (ing) => round2(ing.lots.reduce((s, l) => s + l.qty, 0));
function stockLevel(ing) {
	const stock = stockOf(ing);
	if (stock <= ing.critical) return "CRITICO";
	if (stock <= ing.min) return "BAJO";
	return "OK";
}
/** PEPS / FIFO: takes from the lot that expires first. Mutates the lots it is given. */
function consumeFifo(ing, qty) {
	let left = qty;
	ing.lots.sort((a, b) => a.expires.localeCompare(b.expires));
	for (const lot of ing.lots) {
		if (left <= 0) break;
		const take = Math.min(lot.qty, left);
		lot.qty = round2(lot.qty - take);
		left = round2(left - take);
	}
	ing.lots = ing.lots.filter((l) => l.qty > 0);
}
function recipeCost(item, ingredients) {
	return round2(item.recipe.reduce((s, r) => {
		const ing = ingredients.find((i) => i.id === r.ingredientId);
		return s + (ing ? ing.cost * r.qty : 0);
	}, 0));
}
var SLA_MIN = {
	COCINA: [10, 18],
	BARRA: [4, 8]
};
function slaLevel(elapsedMs, station) {
	const [warn, late] = SLA_MIN[station];
	const min = elapsedMs / 6e4;
	if (min >= late) return "RETRASADO";
	if (min >= warn) return "ATENCION";
	return "EN_TIEMPO";
}
function avgPrepMinutes(d, station) {
	const times = [];
	for (const o of d.orders) for (const i of o.items) if (i.station === station && i.firedAt !== null && i.readyAt !== null) times.push(i.readyAt - i.firedAt);
	if (times.length === 0) return null;
	return round2(times.reduce((a, b) => a + b, 0) / times.length / 6e4);
}
var inPrep = (o, station) => o.items.filter((i) => i.station === station && (i.status === "EN_PREPARACION" || i.status === "HECHO"));
var mxn = new Intl.NumberFormat("es-MX", {
	style: "currency",
	currency: "MXN"
});
var money = (n) => mxn.format(n);
function elapsed(ms) {
	const total = Math.max(0, Math.floor(ms / 1e3));
	const h = Math.floor(total / 3600);
	const m = Math.floor(total % 3600 / 60);
	const s = total % 60;
	const pad = (n) => String(n).padStart(2, "0");
	return h > 0 ? `${h}:${pad(m)}:${pad(s)}` : `${pad(m)}:${pad(s)}`;
}
var clock = (at) => new Date(at).toLocaleTimeString("es-MX", {
	hour: "2-digit",
	minute: "2-digit"
});
var uid = () => crypto.randomUUID().slice(0, 8);
function createTabTransport() {
	const id = crypto.randomUUID();
	const channel = typeof BroadcastChannel === "undefined" ? null : new BroadcastChannel("brasaos");
	return {
		id,
		send(message) {
			channel?.postMessage(message);
			return Promise.resolve();
		},
		subscribe(handler) {
			if (!channel) return;
			channel.onmessage = (e) => {
				if (e.data.from !== id) handler(e.data);
			};
		}
	};
}
function fire(d, items, at) {
	for (const item of items) {
		item.status = "EN_PREPARACION";
		item.firedAt = at;
		const recipe = d.menu.find((m) => m.id === item.menuItemId)?.recipe ?? [];
		for (const r of recipe) {
			const ing = d.ingredients.find((i) => i.id === r.ingredientId);
			if (ing) consumeFifo(ing, r.qty * item.qty);
		}
	}
}
function releaseTable(d, table) {
	if (!table) return;
	for (const t of d.tables) {
		if (t.id !== table.id && t.mergedInto !== table.id) continue;
		t.status = "POR_LIMPIAR";
		t.orderId = null;
		t.guests = 0;
		t.seatedAt = null;
		t.waiterId = null;
		t.mergedInto = null;
	}
}
var KITCHEN_FIRED = /* @__PURE__ */ new Set([
	"EN_PREPARACION",
	"HECHO",
	"LISTO",
	"ENTREGADO"
]);
/** Pure state transition; called through immer's produce, so it mutates its draft. */
function applyEvent(d, ev) {
	d.version += 1;
	const table = (id) => d.tables.find((t) => t.id === id);
	const order = (id) => d.orders.find((o) => o.id === id);
	const audit = (kind, detail) => d.audit.unshift({
		id: `a-${ev.id}`,
		at: ev.at,
		by: ev.by,
		kind,
		detail
	});
	switch (ev.type) {
		case "table/seat": {
			const t = table(ev.tableId);
			if (!t || t.orderId) return;
			const o = {
				id: ev.id,
				tableId: t.id,
				label: t.name,
				waiterId: ev.waiterId,
				guests: ev.guests,
				items: [],
				status: "ABIERTA",
				openedAt: ev.at,
				closedAt: null,
				discountPct: 0,
				payments: [],
				tip: 0,
				tipMethod: null,
				shiftId: null
			};
			d.orders.push(o);
			Object.assign(t, {
				status: "OCUPADA",
				waiterId: ev.waiterId,
				guests: ev.guests,
				seatedAt: ev.at,
				orderId: o.id,
				reservation: null
			});
			return;
		}
		case "table/status": {
			const t = table(ev.tableId);
			if (!t) return;
			t.status = ev.status;
			if (ev.status === "LIBRE") t.reservation = null;
			return;
		}
		case "table/waiter": {
			const t = table(ev.tableId);
			if (!t) return;
			t.waiterId = ev.waiterId;
			const o = t.orderId ? order(t.orderId) : void 0;
			if (o) o.waiterId = ev.waiterId;
			return;
		}
		case "table/merge": {
			const t = table(ev.tableId);
			const into = table(ev.intoId);
			if (!t || !into || t.orderId) return;
			t.mergedInto = into.id;
			t.status = "OCUPADA";
			t.waiterId = into.waiterId;
			return;
		}
		case "table/unmerge": {
			const t = table(ev.tableId);
			if (!t) return;
			t.mergedInto = null;
			t.status = "LIBRE";
			t.waiterId = null;
			return;
		}
		case "table/reserve": {
			const t = table(ev.tableId);
			if (!t || t.orderId) return;
			t.status = "RESERVADA";
			t.reservation = {
				name: ev.name,
				time: ev.time
			};
			return;
		}
		case "table/transferAll":
			for (const t of d.tables) if (t.waiterId === ev.fromWaiterId) t.waiterId = ev.toWaiterId;
			for (const o of d.orders) if (o.status === "ABIERTA" && o.waiterId === ev.fromWaiterId) o.waiterId = ev.toWaiterId;
			return;
		case "tab/open":
			d.orders.push({
				id: ev.id,
				tableId: null,
				label: `Barra · ${ev.name}`,
				waiterId: ev.staffId,
				guests: 1,
				items: [],
				status: "ABIERTA",
				openedAt: ev.at,
				closedAt: null,
				discountPct: 0,
				payments: [],
				tip: 0,
				tipMethod: null,
				shiftId: null
			});
			return;
		case "order/addItem": {
			const o = order(ev.orderId);
			if (o && o.status === "ABIERTA") o.items.push(ev.item);
			return;
		}
		case "order/removeItem": {
			const o = order(ev.orderId);
			if (!o) return;
			o.items = o.items.filter((i) => !(i.id === ev.itemId && i.status === "BORRADOR"));
			return;
		}
		case "order/send": {
			const o = order(ev.orderId);
			if (!o) return;
			const drafts = o.items.filter((i) => i.status === "BORRADOR");
			if (drafts.length === 0) return;
			const kitchen = drafts.filter((i) => i.station === "COCINA");
			const firedCourses = o.items.filter((i) => i.station === "COCINA" && KITCHEN_FIRED.has(i.status)).map((i) => i.course);
			const threshold = firedCourses.length > 0 ? Math.max(...firedCourses) : Math.min(...kitchen.map((i) => i.course));
			const toFire = drafts.filter((i) => i.station === "BARRA" || i.course <= threshold);
			for (const i of drafts) if (!toFire.includes(i)) i.status = "RETENIDO";
			fire(d, toFire, ev.at);
			const t = table(o.tableId);
			if (t && (t.status === "OCUPADA" || t.status === "COMIENDO")) t.status = "ESPERANDO_ORDEN";
			return;
		}
		case "order/fireNext": {
			const o = order(ev.orderId);
			if (!o) return;
			const held = o.items.filter((i) => i.status === "RETENIDO");
			if (held.length === 0) return;
			const next = Math.min(...held.map((i) => i.course));
			fire(d, held.filter((i) => i.course === next), ev.at);
			return;
		}
		case "item/done": {
			const item = order(ev.orderId)?.items.find((i) => i.id === ev.itemId);
			if (!item) return;
			if (item.status === "EN_PREPARACION") {
				item.status = "HECHO";
				item.readyAt = ev.at;
			} else if (item.status === "HECHO") {
				item.status = "EN_PREPARACION";
				item.readyAt = null;
			}
			return;
		}
		case "station/bump": {
			const o = order(ev.orderId);
			if (!o) return;
			const items = inPrep(o, ev.station);
			if (items.length === 0) return;
			for (const i of items) {
				i.status = "LISTO";
				i.readyAt = i.readyAt ?? ev.at;
			}
			d.notices.unshift({
				id: `n-${ev.id}`,
				to: o.waiterId,
				text: `${o.label}: ${ev.station === "COCINA" ? "platillos listos en cocina" : "bebidas listas en barra"}`,
				at: ev.at,
				read: false
			});
			return;
		}
		case "order/deliver": {
			const o = order(ev.orderId);
			if (!o) return;
			for (const i of o.items) if (i.status === "LISTO") i.status = "ENTREGADO";
			const t = table(o.tableId);
			if (t && t.status === "ESPERANDO_ORDEN") t.status = "COMIENDO";
			return;
		}
		case "order/requestBill": {
			const o = order(ev.orderId);
			const t = o ? table(o.tableId) : void 0;
			if (t) t.status = "ESPERANDO_CUENTA";
			return;
		}
		case "order/discount": {
			const o = order(ev.orderId);
			if (!o || o.status !== "ABIERTA") return;
			o.discountPct = ev.pct;
			audit("DESCUENTO", `${o.label}: ${ev.pct}% · ${ev.reason} · autorizó ${ev.authorizedBy}`);
			return;
		}
		case "order/pay": {
			const o = order(ev.orderId);
			if (!o || o.status !== "ABIERTA") return;
			o.items = o.items.filter((i) => i.status !== "BORRADOR");
			o.status = "PAGADA";
			o.closedAt = ev.at;
			o.payments = ev.payments;
			o.tip = ev.tip;
			o.tipMethod = ev.tipMethod;
			o.shiftId = ev.shiftId;
			releaseTable(d, table(o.tableId));
			return;
		}
		case "order/void": {
			const o = order(ev.orderId);
			if (!o || o.status !== "ABIERTA") return;
			o.status = "ANULADA";
			o.closedAt = ev.at;
			releaseTable(d, table(o.tableId));
			audit("ANULACION", `${o.label}: ${ev.reason} · autorizó ${ev.authorizedBy}`);
			return;
		}
		case "shift/open":
			if (d.shifts.some((s) => s.status === "ABIERTO")) return;
			d.shifts.push({
				id: ev.id,
				cashierId: ev.cashierId,
				openedAt: ev.at,
				openingFloat: ev.openingFloat,
				movements: [],
				status: "ABIERTO",
				closing: null
			});
			audit("CAJA", `Apertura de turno con fondo de $${ev.openingFloat.toFixed(2)}`);
			return;
		case "shift/movement": {
			const s = d.shifts.find((x) => x.id === ev.shiftId);
			if (!s || s.status !== "ABIERTO") return;
			s.movements.push({
				id: ev.id,
				kind: ev.kind,
				amount: ev.amount,
				note: ev.note,
				at: ev.at
			});
			audit("CAJA", `${ev.kind} $${ev.amount.toFixed(2)} · ${ev.note}`);
			return;
		}
		case "shift/close": {
			const s = d.shifts.find((x) => x.id === ev.shiftId);
			if (!s || s.status !== "ABIERTO") return;
			s.status = "CERRADO";
			s.closing = ev.closing;
			audit("CIERRE_CAJA", `Corte Z · diferencia en efectivo $${(ev.closing.countedCash - ev.closing.expectedCash).toFixed(2)}${ev.closing.note ? ` · ${ev.closing.note}` : ""}`);
			return;
		}
		case "inv/waste": {
			const ing = d.ingredients.find((i) => i.id === ev.ingredientId);
			if (!ing) return;
			consumeFifo(ing, ev.qty);
			d.waste.unshift({
				id: ev.id,
				ingredientId: ev.ingredientId,
				qty: ev.qty,
				reason: ev.reason,
				note: ev.note,
				at: ev.at,
				by: ev.by
			});
			return;
		}
		case "inv/receive": {
			const ing = d.ingredients.find((i) => i.id === ev.ingredientId);
			if (ing) ing.lots.push({
				id: ev.id,
				qty: ev.qty * ing.factor,
				expires: ev.expires
			});
			return;
		}
		case "po/create":
			d.purchaseOrders.unshift({
				id: ev.id,
				supplier: ev.supplier,
				lines: ev.lines,
				status: "BORRADOR",
				at: ev.at
			});
			return;
		case "po/send": {
			const po = d.purchaseOrders.find((p) => p.id === ev.poId);
			if (po) po.status = "ENVIADA";
			return;
		}
		case "po/discard":
			d.purchaseOrders = d.purchaseOrders.filter((p) => p.id !== ev.poId);
			return;
		case "notice/readAll":
			for (const n of d.notices) if (n.to === ev.staffId) n.read = true;
			return;
		case "audit/log":
			audit(ev.kind, ev.detail);
			return;
	}
}
var STAFF = [
	{
		id: "u-admin",
		name: "Daniela Ríos",
		role: "ADMIN",
		pin: "1111",
		email: "admin@brasaos.mx",
		password: "brasa123"
	},
	{
		id: "u-caja",
		name: "Marco Peña",
		role: "CAJERO",
		pin: "2222",
		email: null,
		password: null
	},
	{
		id: "u-mes1",
		name: "Lucía Hernández",
		role: "MESERO",
		pin: "3333",
		email: null,
		password: null
	},
	{
		id: "u-mes2",
		name: "Diego Salas",
		role: "MESERO",
		pin: "3334",
		email: null,
		password: null
	},
	{
		id: "u-coc",
		name: "Tomás Vera",
		role: "COCINA",
		pin: "4444",
		email: null,
		password: null
	},
	{
		id: "u-bar",
		name: "Iván Luna",
		role: "BARMAN",
		pin: "5555",
		email: null,
		password: null
	},
	{
		id: "u-host",
		name: "Paola Cruz",
		role: "HOSTESS",
		pin: "6666",
		email: null,
		password: null
	},
	{
		id: "u-inv",
		name: "Sofía Mendoza",
		role: "INVENTARIO",
		pin: "7777",
		email: "almacen@brasaos.mx",
		password: "brasa123"
	}
];
var tbl = (id, name, zone, seats) => ({
	id,
	name,
	zone,
	seats,
	status: "LIBRE",
	waiterId: null,
	guests: 0,
	seatedAt: null,
	orderId: null,
	mergedInto: null,
	reservation: null
});
var TABLES = [
	tbl("t1", "Mesa 1", "Salón", 2),
	tbl("t2", "Mesa 2", "Salón", 4),
	tbl("t3", "Mesa 3", "Salón", 4),
	tbl("t4", "Mesa 4", "Salón", 6),
	tbl("t5", "Mesa 5", "Salón", 2),
	tbl("t6", "Mesa 6", "Salón", 4),
	tbl("t7", "Terraza 1", "Terraza", 4),
	tbl("t8", "Terraza 2", "Terraza", 4),
	tbl("t9", "Terraza 3", "Terraza", 6),
	tbl("t10", "Barra 1", "Barra", 2),
	tbl("t11", "Barra 2", "Barra", 2),
	tbl("t12", "VIP 1", "VIP", 8),
	tbl("t13", "VIP 2", "VIP", 10)
];
var ing = (id, name, unit, purchaseUnit, factor, stock, min, critical, purchaseCost, expires) => ({
	id,
	name,
	unit,
	purchaseUnit,
	factor,
	min,
	critical,
	cost: purchaseCost / factor,
	lots: [{
		id: `${id}-l1`,
		qty: Math.round(stock * .4),
		expires
	}, {
		id: `${id}-l2`,
		qty: Math.round(stock * .6),
		expires: expires.replace(/-(\d\d)$/, "-28")
	}]
});
var INGREDIENTS = [
	ing("i-ribeye", "Rib eye", "g", "kg", 1e3, 6400, 4e3, 2e3, 520, "2026-12-06"),
	ing("i-arrachera", "Arrachera", "g", "kg", 1e3, 5200, 3e3, 1500, 340, "2026-12-07"),
	ing("i-picana", "Picaña", "g", "kg", 1e3, 1700, 3e3, 1800, 410, "2026-12-05"),
	ing("i-pollo", "Pollo", "g", "kg", 1e3, 9e3, 4e3, 2e3, 95, "2026-12-04"),
	ing("i-salmon", "Salmón", "g", "kg", 1e3, 2600, 2e3, 1e3, 480, "2026-12-03"),
	ing("i-molida", "Carne molida", "g", "kg", 1e3, 4e3, 2e3, 1e3, 180, "2026-12-05"),
	ing("i-aguacate", "Aguacate", "g", "kg", 1e3, 3600, 4e3, 1500, 85, "2026-12-04"),
	ing("i-queso", "Queso Oaxaca", "g", "kg", 1e3, 3e3, 1500, 700, 160, "2026-12-12"),
	ing("i-chorizo", "Chorizo", "g", "kg", 1e3, 2200, 1e3, 500, 140, "2026-12-10"),
	ing("i-totopos", "Totopos", "g", "kg", 1e3, 5e3, 2e3, 1e3, 60, "2026-12-20"),
	ing("i-pan", "Pan de hamburguesa", "pz", "bolsa", 8, 40, 16, 8, 64, "2026-12-05"),
	ing("i-tequila", "Tequila blanco", "ml", "botella", 750, 4500, 1500, 750, 420, "2027-06-01"),
	ing("i-mezcal", "Mezcal espadín", "ml", "botella", 750, 900, 1500, 750, 560, "2027-06-01"),
	ing("i-licor43", "Licor 43", "ml", "botella", 700, 2100, 700, 350, 610, "2027-06-01"),
	ing("i-limon", "Limón", "g", "kg", 1e3, 6e3, 3e3, 1500, 38, "2026-12-08"),
	ing("i-cerveza", "Cerveza artesanal", "pz", "caja", 24, 72, 48, 24, 720, "2027-03-01"),
	ing("i-vino", "Vino tinto de la casa", "ml", "botella", 750, 6e3, 3e3, 1500, 290, "2028-01-01"),
	ing("i-cafe", "Café en grano", "g", "kg", 1e3, 2400, 1e3, 500, 380, "2027-02-01"),
	ing("i-agua", "Agua mineral", "pz", "caja", 24, 96, 48, 24, 240, "2027-08-01"),
	ing("i-cajeta", "Cajeta", "g", "kg", 1e3, 1800, 800, 400, 150, "2027-01-15"),
	ing("i-chocolate", "Chocolate amargo", "g", "kg", 1e3, 2200, 1e3, 500, 260, "2027-04-01")
];
var food = (id, name, category, price, course, recipe, opts = {}) => ({
	id,
	name,
	category,
	price,
	station: "COCINA",
	course,
	doneness: opts.doneness ?? false,
	removable: opts.removable ?? [],
	extras: opts.extras ?? [],
	recipe: recipe.map(([ingredientId, qty]) => ({
		ingredientId,
		qty
	})),
	spec: null
});
var drink = (id, name, category, price, recipe, spec = null) => ({
	id,
	name,
	category,
	price,
	station: "BARRA",
	course: 0,
	doneness: false,
	removable: [],
	extras: [],
	recipe: recipe.map(([ingredientId, qty]) => ({
		ingredientId,
		qty
	})),
	spec
});
var MENU = [
	food("m-guac", "Guacamole con totopos", "Entradas", 145, 1, [
		["i-aguacate", 250],
		["i-totopos", 120],
		["i-limon", 30]
	], { removable: [
		"cilantro",
		"cebolla",
		"chile"
	] }),
	food("m-fundido", "Queso fundido con chorizo", "Entradas", 165, 1, [["i-queso", 200], ["i-chorizo", 80]], { removable: ["chorizo"] }),
	food("m-empanadas", "Empanadas de rib eye", "Entradas", 155, 1, [["i-ribeye", 120], ["i-queso", 60]]),
	food("m-ribeye", "Rib eye 400 g", "Fuertes", 620, 2, [["i-ribeye", 400]], {
		doneness: true,
		extras: [{
			name: "Guacamole",
			price: 45
		}, {
			name: "Queso fundido",
			price: 55
		}]
	}),
	food("m-arrachera", "Arrachera 300 g", "Fuertes", 420, 2, [["i-arrachera", 300]], {
		doneness: true,
		extras: [{
			name: "Guacamole",
			price: 45
		}]
	}),
	food("m-picana", "Picaña a la brasa", "Fuertes", 480, 2, [["i-picana", 350]], { doneness: true }),
	food("m-pollo", "Pollo al carbón", "Fuertes", 285, 2, [["i-pollo", 450], ["i-limon", 20]]),
	food("m-salmon", "Salmón a la leña", "Fuertes", 395, 2, [["i-salmon", 220], ["i-limon", 20]], { removable: ["mantequilla"] }),
	food("m-burger", "Hamburguesa Brasa", "Fuertes", 245, 2, [
		["i-molida", 180],
		["i-pan", 1],
		["i-queso", 40]
	], {
		doneness: true,
		removable: [
			"cebolla",
			"jitomate",
			"pepinillos"
		],
		extras: [{
			name: "Tocino",
			price: 35
		}, {
			name: "Doble carne",
			price: 80
		}]
	}),
	food("m-flan", "Flan de cajeta", "Postres", 110, 3, [["i-cajeta", 80]]),
	food("m-pastel", "Pastel de chocolate", "Postres", 125, 3, [["i-chocolate", 90]]),
	food("m-churros", "Churros con cajeta", "Postres", 95, 3, [["i-cajeta", 50]]),
	drink("m-margarita", "Margarita clásica", "Coctelería", 165, [["i-tequila", 60], ["i-limon", 40]], {
		glass: "Copa margarita escarchada con sal",
		measures: [
			"60 ml tequila blanco",
			"30 ml triple sec",
			"30 ml jugo de limón",
			"Hielo, agitar 10 s"
		],
		garnish: "Rodaja de limón"
	}),
	drink("m-mezcalita", "Mezcalita de piña", "Coctelería", 175, [["i-mezcal", 60], ["i-limon", 20]], {
		glass: "Vaso old fashioned con chile tajín",
		measures: [
			"60 ml mezcal espadín",
			"90 ml jugo de piña",
			"15 ml jarabe natural",
			"Hielo, agitar"
		],
		garnish: "Triángulo de piña asada"
	}),
	drink("m-carajillo", "Carajillo", "Coctelería", 160, [["i-licor43", 60], ["i-cafe", 18]], {
		glass: "Vaso old fashioned",
		measures: [
			"60 ml Licor 43",
			"1 espresso doble",
			"Hielo, shakeado"
		],
		garnish: "3 granos de café"
	}),
	drink("m-cerveza", "Cerveza artesanal", "Cervezas y vinos", 95, [["i-cerveza", 1]]),
	drink("m-vino", "Copa de vino tinto", "Cervezas y vinos", 180, [["i-vino", 150]], {
		glass: "Copa bordeaux",
		measures: ["150 ml vino tinto de la casa"],
		garnish: "Sin garnitura"
	}),
	drink("m-limonada", "Limonada mineral", "Sin alcohol", 65, [["i-limon", 60], ["i-agua", 1]]),
	drink("m-agua", "Agua mineral", "Sin alcohol", 50, [["i-agua", 1]]),
	drink("m-cafe", "Café americano", "Cafetería", 55, [["i-cafe", 14]])
];
function makeItem(menu, id, seat, extra = {}) {
	return {
		id,
		menuItemId: menu.id,
		name: menu.name,
		price: menu.price,
		extrasTotal: 0,
		qty: 1,
		seat,
		course: menu.course,
		station: menu.station,
		mods: [],
		allergy: null,
		status: "BORRADOR",
		firedAt: null,
		readyAt: null,
		...extra
	};
}
/** Builds the example restaurant by replaying a short service through the same reducer the app uses. */
function createSeed(now) {
	const base = {
		version: 0,
		staff: STAFF,
		tables: TABLES,
		menu: MENU,
		ingredients: INGREDIENTS,
		orders: [],
		shifts: [],
		waste: [],
		purchaseOrders: [],
		notices: [],
		audit: []
	};
	const min = 6e4;
	let n = 0;
	const events = [];
	const at = (minutesAgo, by, body) => {
		n += 1;
		events.push({
			...body,
			id: `s${n}`,
			at: now - minutesAgo * min,
			by
		});
		return `s${n}`;
	};
	const m = (id) => MENU.find((x) => x.id === id);
	const add = (ago, orderId, menuId, seat, extra = {}) => at(ago, "u-mes1", {
		type: "order/addItem",
		orderId,
		item: makeItem(m(menuId), `si${n + 1}`, seat, extra)
	});
	const pay = (ago, orderId, total, method, tip, shiftId, bumpAgo) => {
		at(bumpAgo + 7, "u-bar", {
			type: "station/bump",
			orderId,
			station: "BARRA"
		});
		at(bumpAgo, "u-coc", {
			type: "station/bump",
			orderId,
			station: "COCINA"
		});
		at(ago + 1, "u-mes1", {
			type: "order/deliver",
			orderId
		});
		at(ago, "u-caja", {
			type: "order/pay",
			orderId,
			payments: [{
				method,
				amount: total
			}],
			tip,
			tipMethod: method,
			shiftId
		});
	};
	const shift = at(300, "u-caja", {
		type: "shift/open",
		cashierId: "u-caja",
		openingFloat: 2e3
	});
	const a = at(200, "u-host", {
		type: "table/seat",
		tableId: "t2",
		guests: 2,
		waiterId: "u-mes1"
	});
	add(195, a, "m-guac", 1);
	add(195, a, "m-arrachera", 1, { mods: ["Término medio"] });
	add(195, a, "m-pollo", 2);
	add(195, a, "m-cerveza", 1);
	add(195, a, "m-limonada", 2);
	at(194, "u-mes1", {
		type: "order/send",
		orderId: a
	});
	at(186, "u-coc", {
		type: "station/bump",
		orderId: a,
		station: "COCINA"
	});
	at(180, "u-mes1", {
		type: "order/fireNext",
		orderId: a
	});
	pay(150, a, 1010, "EFECTIVO", 100, shift, 166);
	at(145, "u-mes1", {
		type: "table/status",
		tableId: "t2",
		status: "LIBRE"
	});
	const b = at(170, "u-host", {
		type: "table/seat",
		tableId: "t7",
		guests: 3,
		waiterId: "u-mes2"
	});
	add(168, b, "m-ribeye", 1, { mods: ["Tres cuartos"] });
	add(168, b, "m-ribeye", 2, { mods: ["Término medio"] });
	add(168, b, "m-burger", 3);
	add(168, b, "m-margarita", 1);
	add(168, b, "m-margarita", 2);
	add(168, b, "m-vino", 3);
	at(167, "u-mes2", {
		type: "order/send",
		orderId: b
	});
	pay(110, b, 1995, "TARJETA", 300, shift, 151);
	at(105, "u-mes2", {
		type: "table/status",
		tableId: "t7",
		status: "LIBRE"
	});
	const c = at(120, "u-host", {
		type: "table/seat",
		tableId: "t5",
		guests: 2,
		waiterId: "u-mes1"
	});
	add(118, c, "m-salmon", 1);
	add(118, c, "m-picana", 2, { mods: ["Bien cocido"] });
	add(118, c, "m-carajillo", 1);
	add(118, c, "m-carajillo", 2);
	at(117, "u-mes1", {
		type: "order/send",
		orderId: c
	});
	pay(70, c, 1195, "TARJETA", 180, shift, 103);
	at(60, "u-caja", {
		type: "shift/movement",
		shiftId: shift,
		kind: "SALIDA",
		amount: 180,
		note: "Hielo para barra"
	});
	const d1 = at(42, "u-host", {
		type: "table/seat",
		tableId: "t4",
		guests: 4,
		waiterId: "u-mes1"
	});
	add(38, d1, "m-guac", 1);
	add(38, d1, "m-fundido", 2);
	add(38, d1, "m-ribeye", 1, {
		mods: ["Término medio"],
		extrasTotal: 45
	});
	add(38, d1, "m-arrachera", 2, { mods: ["Tres cuartos"] });
	add(38, d1, "m-salmon", 3, { allergy: "Alergia a mariscos" });
	add(38, d1, "m-burger", 4, { mods: ["Bien cocido", "Sin cebolla"] });
	add(38, d1, "m-margarita", 1);
	add(38, d1, "m-cerveza", 2);
	add(38, d1, "m-cerveza", 4);
	add(38, d1, "m-limonada", 3);
	add(38, d1, "m-flan", 1);
	add(38, d1, "m-pastel", 3);
	at(37, "u-mes1", {
		type: "order/send",
		orderId: d1
	});
	at(30, "u-coc", {
		type: "station/bump",
		orderId: d1,
		station: "COCINA"
	});
	at(33, "u-bar", {
		type: "station/bump",
		orderId: d1,
		station: "BARRA"
	});
	at(29, "u-mes1", {
		type: "order/deliver",
		orderId: d1
	});
	at(19, "u-mes1", {
		type: "order/fireNext",
		orderId: d1
	});
	const d2 = at(14, "u-host", {
		type: "table/seat",
		tableId: "t8",
		guests: 2,
		waiterId: "u-mes2"
	});
	add(12, d2, "m-empanadas", 1);
	add(12, d2, "m-guac", 2, { mods: ["Sin cilantro"] });
	add(12, d2, "m-picana", 1, { mods: ["Término medio"] });
	add(12, d2, "m-pollo", 2);
	add(12, d2, "m-mezcalita", 1);
	add(12, d2, "m-vino", 2);
	at(11, "u-mes2", {
		type: "order/send",
		orderId: d2
	});
	const d3 = at(6, "u-host", {
		type: "table/seat",
		tableId: "t12",
		guests: 6,
		waiterId: "u-mes1"
	});
	add(4, d3, "m-margarita", 1);
	add(4, d3, "m-margarita", 2);
	add(4, d3, "m-carajillo", 3);
	add(4, d3, "m-cerveza", 4);
	add(4, d3, "m-cerveza", 5);
	add(4, d3, "m-agua", 6);
	at(3, "u-mes1", {
		type: "order/send",
		orderId: d3
	});
	const d4 = at(75, "u-host", {
		type: "table/seat",
		tableId: "t1",
		guests: 2,
		waiterId: "u-mes2"
	});
	add(72, d4, "m-burger", 1);
	add(72, d4, "m-pollo", 2);
	add(72, d4, "m-cerveza", 1);
	add(72, d4, "m-agua", 2);
	at(71, "u-mes2", {
		type: "order/send",
		orderId: d4
	});
	at(58, "u-coc", {
		type: "station/bump",
		orderId: d4,
		station: "COCINA"
	});
	at(68, "u-bar", {
		type: "station/bump",
		orderId: d4,
		station: "BARRA"
	});
	at(57, "u-mes2", {
		type: "order/deliver",
		orderId: d4
	});
	at(8, "u-mes2", {
		type: "order/requestBill",
		orderId: d4
	});
	at(5, "u-host", {
		type: "table/reserve",
		tableId: "t13",
		name: "Familia Ortega",
		time: "21:00"
	});
	at(90, "u-inv", {
		type: "inv/waste",
		ingredientId: "i-aguacate",
		qty: 400,
		reason: "CADUCIDAD",
		note: "Lote maduro de más"
	});
	at(20, "u-inv", {
		type: "po/create",
		supplier: "Carnes del Norte",
		lines: [{
			ingredientId: "i-picana",
			qty: 6
		}]
	});
	return produce(base, (draft) => {
		for (const ev of events) applyEvent(draft, ev);
		for (const notice of draft.notices) notice.read = notice.at < now - 10 * min;
	});
}
var EMPTY = {
	version: 0,
	staff: [],
	tables: [],
	menu: [],
	ingredients: [],
	orders: [],
	shifts: [],
	waste: [],
	purchaseOrders: [],
	notices: [],
	audit: []
};
var useDomain = create()(() => ({
	...EMPTY,
	booted: false
}));
var transport = null;
/** Starts the example restaurant in the browser. Safe to call more than once. */
function bootDomain() {
	if (typeof window === "undefined" || useDomain.getState().booted) return;
	useDomain.setState({
		...createSeed(Date.now()),
		booted: true
	});
	transport = createTabTransport();
	const self = transport;
	self.subscribe((msg) => {
		if (msg.kind === "hello") {
			const { booted: _booted, ...state } = useDomain.getState();
			self.send({
				kind: "snapshot",
				from: self.id,
				state
			});
		} else if (msg.kind === "snapshot") {
			if (msg.state.version > useDomain.getState().version) useDomain.setState(msg.state);
		} else if (msg.kind === "event") useDomain.setState((s) => produce(s, (d) => applyEvent(d, msg.event)));
		else useSession.getState().signOut();
	});
	self.send({
		kind: "hello",
		from: self.id
	});
}
/**
* The only way to change restaurant data. The screen updates at once (optimistic); the event
* then goes out to the other terminals, and if it is refused the change is rolled back.
*/
function dispatch(body) {
	const by = useSession.getState().staff?.id ?? "sistema";
	const event = {
		...body,
		id: uid(),
		at: Date.now(),
		by
	};
	const before = useDomain.getState();
	useDomain.setState((s) => produce(s, (d) => applyEvent(d, event)));
	transport?.send({
		kind: "event",
		from: transport.id,
		event
	}).catch(() => {
		useDomain.setState(before);
		toast.error("No se pudo guardar el cambio. Se deshizo en pantalla.");
	});
	return event.id;
}
function signOutOtherTerminals() {
	if (transport) transport.send({
		kind: "sign-out-others",
		from: transport.id
	});
}
var staffName = (d, id) => d.staff.find((s) => s.id === id)?.name ?? "Sin asignar";
//#endregion
export { stockLevel as C, useDomain as E, staffName as S, uid as T, shiftSummary as _, clock as a, splitBySeat as b, dispatch as c, lineTotal as d, makeItem as f, round2 as g, recipeCost as h, changeDue as i, elapsed as l, orderTotals as m, avgPrepMinutes as n, cn as o, money as p, bootDomain as r, difference as s, STAFF as t, inPrep as u, signOutOtherTerminals as v, stockOf as w, splitEqual as x, slaLevel as y };
