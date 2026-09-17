export class ParamType {
	static IntType: ParamType = new ParamType("int", "\\d+");
	static StringType: ParamType = new ParamType("string", "[a-zA-Z]+");
	static SlugType: ParamType = new ParamType("slug", "[a-z0-9-]+");
	static BooleanType: ParamType = new ParamType("boolean", "(true|false)");

	static values(): ParamType[] {
		return [
			ParamType.IntType,
			ParamType.StringType,
			ParamType.SlugType,
			ParamType.BooleanType,
		];
	}

	static getParam(key: string): ParamType | null {
		const paramTypes: { [key: string]: ParamType } = {
			[ParamType.IntType.getType()]: ParamType.IntType,
			[ParamType.StringType.getType()]: ParamType.StringType,
			[ParamType.SlugType.getType()]: ParamType.SlugType,
			[ParamType.BooleanType.getType()]: ParamType.BooleanType,
		};

		return paramTypes[key];
	}

	static isValidParam(): boolean {
		return true;
	}

	#type: string;
	#pieceOfRegex: string;
	constructor(type: string, pieceOfRegex: string) {
		this.#type = type;
		this.#pieceOfRegex = pieceOfRegex;
	}

	getRegex(name: string): string {
		return `(?<${name}>${this.#pieceOfRegex})`;
	}

	getType(): string {
		return this.#type;
	}

	isTypeEqual(type: string) {
		return this.#type === type;
	}
}
