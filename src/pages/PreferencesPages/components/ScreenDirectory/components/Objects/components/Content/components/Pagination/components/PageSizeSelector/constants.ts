function size(value: number) {
	return {
		key: value.toString(),
		label: value.toString(),
		value,
	};
}

export const sizes = [
	size(5),
	size(10),
	size(20),
	size(30),
	size(40),
	size(50),
	size(100),
	size(125),
	size(150),
	size(175),
	size(200),
];

export default {
	sizes,
};
