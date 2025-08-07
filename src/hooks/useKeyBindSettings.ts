/* eslint-disable import/no-unresolved */

import { keys } from "uikit";
import { Keybind } from "uikit/dist/utils/keys";
import { BaseKeybindEntries } from "../redux/reducers/settings/keybinds";
import { useTypedSelector } from "../redux/store";
import useKeyBind from "./useKeyBind";

type Handler = (event: KeyboardEvent) => void;

export function useKeyBindSettings(
	key: keyof BaseKeybindEntries<"meta">,
	callback: Handler,
) {
	const keybindEntry = useTypedSelector(
		(state) => state.settings.keybinds[key],
	);

	useKeyBind(keybindEntry as Keybind, callback);
}

export function useKeyBindName(key: keyof BaseKeybindEntries<"meta">) {
	const keybindEntry = useTypedSelector(
		(state) => state.settings.keybinds[key],
	);

	return (keybindEntry as Keybind)
		.map((k) => keys.keyNames[k] || k)
		.join(" + ");
}
