import type { AddRoutePathInterface } from "../interfaces/add_path.interface.js";
import {
	normalizePath,
	hasTypeParams,
	extractParamsNames,
	compiledUrlPattern,
} from "../helpers/url-regex.js";
import type {
	Controller,
	MiddlewareFunction,
	RouteMap,
	FunctionDescriptor,
	PathKwargs,
	ControllerRegistry,
	ParamControllerRegistry,
} from "../core/type.js";
import { buildFunctionDescriptor } from "../helpers/function-descriptor.helper.js";
import { setMethodsSafety } from "../helpers/set-methods.helper.js";
import { updateRouteMap } from "../helpers/update-route-map.helper.js";

export abstract class AddRoutePathAbc implements AddRoutePathInterface {
	protected paths: ControllerRegistry;
	protected dynamicPath: ParamControllerRegistry;

	constructor(_paths: ControllerRegistry, _dynamicPath: ParamControllerRegistry) {
		this.paths = _paths;
		this.dynamicPath = _dynamicPath;
	}

	route(url: string, callback: Controller, kwargs?: PathKwargs): void {
		url = normalizePath(url);

		const middlewares: MiddlewareFunction[] = kwargs?.handlers ?? [];
		const incomingMethods: string[] = kwargs?.methods ?? [];
		const methodsMap: RouteMap = new Map();
		const isDynamic: boolean = hasTypeParams(url);
		const params: string[] = isDynamic ? extractParamsNames(url) : [];
		const descriptor: FunctionDescriptor = buildFunctionDescriptor(
			params,
			callback,
			middlewares,
		);

		setMethodsSafety(incomingMethods, descriptor, methodsMap);

		if (!isDynamic) {
			const existing: RouteMap | undefined = this.paths.get(url);
			if (existing) {
				updateRouteMap(existing, methodsMap);
				return;
			}
			this.paths.set(url, methodsMap);
			return;
		}

		const pattern: RegExp = compiledUrlPattern(url);

		for (const existingKey of this.dynamicPath.keys()) {
			if (existingKey.source === pattern.source) {
				updateRouteMap(this.dynamicPath.get(existingKey)!, methodsMap);
				return;
			}
		}

		this.dynamicPath.set(pattern, methodsMap);
	}
}
