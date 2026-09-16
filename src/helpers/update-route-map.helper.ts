import type { RouteMap } from "../core/type.js";


export function updateRouteMap(target: RouteMap, incoming: RouteMap): void {
	for (const [method, descriptor] of incoming) {
		target.set(method, descriptor);
	}
}
