import { MiddlewareFunction } from '../core/type';
import { RawRouteParams } from '../types/router.type.js';

export interface GetMiddlewareI {
	getMiddleware(): Generator<MiddlewareFunction>;
}
