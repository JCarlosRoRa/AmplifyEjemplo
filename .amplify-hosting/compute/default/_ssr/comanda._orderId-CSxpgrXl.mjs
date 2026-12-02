import { _ as createFileRoute, g as lazyRouteComponent } from "../_libs/@tanstack/react-router+[...].mjs";
import { r as guard } from "./session-Xua_P8F0.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/comanda._orderId-CSxpgrXl.js
function pageHead(title, description) {
	const full = `${title} · BrasaOS`;
	return { meta: [
		{ title: full },
		{
			name: "description",
			content: description
		},
		{
			property: "og:title",
			content: full
		},
		{
			property: "og:description",
			content: description
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary"
		}
	] };
}
var $$splitComponentImporter = () => import("./comanda._orderId-B5L-Y3TV.mjs");
var Route = createFileRoute("/_authenticated/comanda/$orderId")({
	beforeLoad: () => guard("/comanda"),
	head: () => pageHead("Comanda", "Toma de comanda con modificadores, tiempos y división de cuenta."),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
//#endregion
export { pageHead as n, Route as t };
