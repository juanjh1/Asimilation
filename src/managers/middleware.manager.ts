import type { MiddlewareManagerI } from "../interfaces/middleware-manager.js";
import type { MiddlewareFunction } from "../core/type.js";
import type { ArgumentedIncomingMessageInterface } from "../interfaces/custom-request.js";
import type { ArgumentedServerResponseInterface } from "../interfaces/custom-server-response.js";
import type { HttpPair } from "../types/mensaje-exchange.type.js";

export default class MiddlewareManager implements MiddlewareManagerI {
	#middlewares: MiddlewareFunction[];

	constructor() {
		this.#middlewares = [];
	}

	set(middleware: MiddlewareFunction): void {
		this.#middlewares.push(middleware);
	}

	async #runner(
		middlewareList: MiddlewareFunction[],
		req: ArgumentedIncomingMessageInterface,
		res: ArgumentedServerResponseInterface,
	): Promise<void> {
		async function dispatch(index: number): Promise<void> {
			if (middlewareList.length == 0) return Promise.resolve();
			const current = middlewareList[index];
			if (current) {
				return Promise.resolve(
					await current(req, res, async (error?: Error) => {
						if (error) {
							Promise.reject(error);
						}
						await dispatch(index + 1);
					}),
				);
			}
			return Promise.resolve();
		}

		return dispatch(0);
	}

	async run(
		req: ArgumentedIncomingMessageInterface,
		res: ArgumentedServerResponseInterface,
		callbackMidd: MiddlewareFunction,
	): Promise<HttpPair> {
		const newMiddList = this.#middlewares.concat(callbackMidd);
		await this.#runner(newMiddList, req, res);

		return { req, res };
	}

	async runRouteMiddlewares(
		req: ArgumentedIncomingMessageInterface,
		res: ArgumentedServerResponseInterface,
		middlewareList: MiddlewareFunction[],
		callbackMidd: MiddlewareFunction,
	): Promise<HttpPair> {
		await this.#runner(middlewareList.concat(callbackMidd), req, res);
		return { req, res };
	}
}
