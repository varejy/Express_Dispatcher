export function limit<Element>(
	array: Element[],
	size: number,
	add: (index: number) => Element,
) {
	const arrayLength = array.length;

	if (arrayLength !== size)
		if (size > arrayLength)
			array.concat(
				...Array(size - arrayLength)
					.fill(null)
					.map((_, index) => add(index)),
			);
		else array.slice(0, size);
}

export default { limit };
