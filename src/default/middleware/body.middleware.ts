import type { ArgumentedIncomingMessageAbc } from "../../abstract/abstract_req.js";
import type { ArgumentedServerResponseAbc } from "../../abstract/abstract_res.js";
import { BodyError } from "../../constants/bodyErrorConstant.js";
import { readBody } from "../../helpers/DataEventListener.helper.js";
import { parseStringToJson } from "../../helpers/string-to-json.js";

export const BodyParseDefault = async (
	req: ArgumentedIncomingMessageAbc,
	res: ArgumentedServerResponseAbc,
	next: (error?: Error) => void,
): Promise<void> => {
	const rawBody = await readBody(req);
	if (rawBody.trim() === "") {
		req.body = null;
	} else {
		const parseBody = parseStringToJson(rawBody);
		if (parseBody instanceof BodyError) {
			// need throw a next error
			return;
		}
		req.body = parseBody;
	}
	next();
};
