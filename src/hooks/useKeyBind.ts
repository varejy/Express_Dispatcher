/* eslint-disable no-shadow */
/* eslint-disable no-param-reassign */

import { useEffect, useMemo, useState } from "react";
import { v4 as uuid } from "uuid";
import { sortedIndex } from "lodash";
import { keys } from "uikit";

type KeyName = keys.KeyName;
type Keybind = keys.Keybind;
const { keyNames } = keys;

const normalizeKey = (key: KeyName) => keyNames[key] || key;
const normalizeKeybind = (keybind: Keybind) => {
	if (Array.isArray(keybind)) {
		return keybind.map(normalizeKey).sort((a, b) => a.localeCompare(b));
	}

	if (keybind) return [keybind];

	return [];
};

type Handler = (event: KeyboardEvent) => void;

interface State {
	keys: Exclude<Keybind, undefined>;
	listeners: Record<
		string,
		{
			bind: Keybind;
			handler: Handler;
		}
	>;
	stack: string[];
}

const state: State = {
	keys: [],
	listeners: {},
	stack: [],
};

function register(id: string, bind: Keybind, handler: Handler) {
	state.listeners[id] = {
		bind,
		handler,
	};

	if (!state.stack.includes(id)) state.stack.unshift(id);
}

function unregister(id: string) {
	delete state.listeners[id];
	state.stack.splice(state.stack.indexOf(id), 1);
}

function emit(keybind: Keybind, event: KeyboardEvent) {
	keybind = normalizeKeybind(keybind);

	const id = state.stack.find(
		(id) =>
			keybind.length === state.listeners[id].bind.length &&
			keybind.every((key, i) => key === state.listeners[id].bind[i]),
	);

	if (!id) return;
	const listener = state.listeners[id];
	listener.handler(event);
}

export function keyDownHandler(event: KeyboardEvent) {
	if (!event.code) return;

	const key = normalizeKey(event.code);

	if (state.keys.includes(key)) return;

	state.keys.splice(sortedIndex(state.keys, key), 0, key);

	emit(state.keys, event);
}

export function keyUpHandler(event: KeyboardEvent) {
	if (!event.code) return;

	const key = normalizeKey(event.code);

	state.keys.splice(state.keys.indexOf(key), 1);
}

export default function useKeyBind(keybind: Keybind, handler: Handler) {
	const [id] = useState(uuid());

	// eslint-disable-next-line react-hooks/exhaustive-deps
	useEffect(() => () => unregister(id), []);

	const bind = useMemo(() => normalizeKeybind(keybind), [keybind]);

	register(id, bind, handler);
}
