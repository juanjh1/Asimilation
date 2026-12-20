import { IncomingMessage } from "node:http";

export function readBody(req: IncomingMessage) {
	return new Promise<string>((resolve, reject) => {
		const chunks: Buffer[] = [];

		req.on("data", (chunk) => chunks.push(chunk));

		req.on("end", () => {
			const fullBody = Buffer.concat(chunks).toString();
			resolve(fullBody);
		});

		req.on("error", (error) => reject(error));
	});
}
