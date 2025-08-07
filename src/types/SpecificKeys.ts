type SpecificKeys<T, Value> = T extends Value[]
	? number
	: {
			[K in keyof T]: T[K] extends Value ? K : never;
	  }[keyof T];

export default SpecificKeys;
