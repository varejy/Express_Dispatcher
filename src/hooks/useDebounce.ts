/* eslint-disable func-names */
import _ from "lodash";

import { useMemo } from "react";
import { useChanged } from "uikit";

type AnyFunction = (this: any, ...args: any[]) => any;

type Parameters<Func extends AnyFunction> = Func extends (
	this: any,
	...params: infer Params
) => any
	? Params
	: never;

type This<Func extends AnyFunction> = Func extends (
	this: infer T,
	...params: any[]
) => any
	? T
	: never;

interface Debounced<Handler extends AnyFunction> {
	(this: This<Handler>, ...params: Parameters<Handler>):
		| ReturnType<Handler>
		| undefined;

	cancel(): void;
	flush(): ReturnType<Handler> | undefined;
	pending(): boolean;
}

function debounce<Handler extends AnyFunction>(handler: Handler, time: number) {
	const state = { awaiting: false };

	const callback = function (...params) {
		const result = handler.call(this, ...params);

		state.awaiting = false;

		return result;
	} as Handler;

	const debounced = _.debounce(callback, time);

	const overridden = function (...params) {
		state.awaiting = true;
		return debounced.call(this, ...params);
	} as Debounced<Handler>;

	function cancel() {
		state.awaiting = false;

		debounced.cancel();
	}

	function pending() {
		return state.awaiting;
	}

	overridden.cancel = cancel;
	overridden.flush = debounced.flush;
	overridden.pending = pending;

	return overridden;
}

export default function useDebounce<Handler extends AnyFunction>(
	handler: Handler,
	time = 300,
) {
	const debounced = useMemo(() => debounce(handler, time), [handler, time]);

	useChanged((prevDebounced) => {
		prevDebounced?.cancel();
	}, debounced);

	return debounced;
}
