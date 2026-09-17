import { validateMethod } from "./url-validation.js";
import type { RouteMap, FunctionDescriptor } from "../core/type.js";
import { METHODS } from "http";

function basicRegisterMethods(
	incomingMethods: string[],
	methodsMap: RouteMap,
	functionDescriptor: FunctionDescriptor,
) {
	incomingMethods.forEach((method: string) => {
		methodsMap.set(method, functionDescriptor);
	});
}

function registerAllMethodsByDefault(
	methodsMap: RouteMap,
	functionDescriptor: FunctionDescriptor,
): void {
	basicRegisterMethods(METHODS, methodsMap, functionDescriptor);
}

function registerMethods(
	incomingMethods: string[],
	methodsMap: RouteMap,
	functionDescriptor: FunctionDescriptor,
): void {
	const contextIncomingMethods = incomingMethods.map((method: string) => {
		method = method.toUpperCase();
		validateMethod(method);
		return method;
	});
	basicRegisterMethods(contextIncomingMethods, methodsMap, functionDescriptor);
}

export function setMethodsSafety(
	incomingMethods: string[],
	functionDescriptor: FunctionDescriptor,
	methodsMap: RouteMap,
): void {
	if (incomingMethods.length !== 0) {
		registerMethods(incomingMethods, methodsMap, functionDescriptor);
	} else {
		registerAllMethodsByDefault(methodsMap, functionDescriptor);
	}
}
