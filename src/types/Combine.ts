type Combine2<Type1, Type2> = {
	[P in keyof Type2 as P extends keyof Type1
		? P
		: never]: P extends keyof Type1 ? Type1[P] : never;
} & {
	[P in keyof Type1 as P extends keyof Type2 ? never : P]?: Type1[P];
} & {
	[P in keyof Type2 as P extends keyof Type1 ? never : P]?: Type2[P];
};

type Combine<Type1, Type2, Type3 = never> = [Type3] extends [never]
	? Combine2<Type1, Type2>
	: Combine2<Combine2<Type1, Type2>, Type3>;

export default Combine;
