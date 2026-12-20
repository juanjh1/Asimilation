import { BodyError, BodyErrorInst } from "../constants/bodyErrorConstant";

export function parseStringToJson<T extends Object>(str: string): T | BodyError {
	let parsed;
	try {
		parsed = JSON.parse(str) as T;
	} catch (e) {
		return BodyErrorInst;
	}
	return parsed;
}
