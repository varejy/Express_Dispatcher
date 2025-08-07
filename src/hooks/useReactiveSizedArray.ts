/* eslint-disable no-param-reassign */

import { useMemo, useRef } from "react";
import { useRender } from "uikit";

function useReactiveSizedArray<Element>(
	size: number,
	add: (index: number) => Element,
) {
	const render = useRender();

	const handler = useMemo(
		() => ({
			set(target: Element[], property: string | symbol, value: Element) {
				target[property] = value;

				arrayRef.current = new Proxy([...target], handler);

				render();

				return true;
			},
		}),
		[render],
	);

	const arrayRef = useRef(new Proxy([] as Element[], handler));
	const array = arrayRef.current;
	const arrayLength = array.length;

	if (arrayLength !== size) {
		if (size > arrayLength)
			arrayRef.current = new Proxy(
				[
					...array,
					...Array(size - arrayLength)
						.fill(null)
						.map((_, index) => add(index)),
				],
				handler,
			);
		else arrayRef.current = new Proxy([...array].slice(0, size), handler);
	}

	return arrayRef.current;
}

export default useReactiveSizedArray;
