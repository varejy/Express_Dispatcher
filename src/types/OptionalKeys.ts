type OptionalKeys<T> = T extends any[]
	? number
	: {
			// eslint-disable-next-line @typescript-eslint/ban-types
			[K in keyof T]-?: {} extends { [P in K]: T[K] } ? K : never;
	  }[keyof T];

export default OptionalKeys;
