/* eslint-disable no-param-reassign */
import { createSlice, CaseReducer, PayloadAction } from "@reduxjs/toolkit";
import {
	KeybindEntry,
	DataKind,
	EntryList,
	EntryGroup,
} from "../../../types/settingEntries";

export interface BaseKeybindEntries<Data extends DataKind> {
	// Order modal
	newOrder: KeybindEntry<Data>;
	editOrder: KeybindEntry<Data>;
	closeOrder: KeybindEntry<Data>;
	copyOrder: KeybindEntry<Data>;

	// Order colors
	color1: KeybindEntry<Data>;
	color2: KeybindEntry<Data>;
	color3: KeybindEntry<Data>;
	color4: KeybindEntry<Data>;
	color5: KeybindEntry<Data>;
	color6: KeybindEntry<Data>;
	color7: KeybindEntry<Data>;
	color8: KeybindEntry<Data>;
	color9: KeybindEntry<Data>;
	color10: KeybindEntry<Data>;

	// Points
	addPoint: KeybindEntry<Data>;
	insertPoint: KeybindEntry<Data>;
	editPoint: KeybindEntry<Data>;
	deletePoint: KeybindEntry<Data>;

	// Order tabs
	tab1: KeybindEntry<Data>;
	tab2: KeybindEntry<Data>;
	tab3: KeybindEntry<Data>;
	tab4: KeybindEntry<Data>;
	tab5: KeybindEntry<Data>;
	tab6: KeybindEntry<Data>;
	tab7: KeybindEntry<Data>;
	tab8: KeybindEntry<Data>;
	tab9: KeybindEntry<Data>;
	tab10: KeybindEntry<Data>;
	tab11: KeybindEntry<Data>;
	tab12: KeybindEntry<Data>;

	// Search filter
	searchFilterStreet: KeybindEntry<Data>;
	searchFilterObjects: KeybindEntry<Data>;
	searchFilterLocalObjects: KeybindEntry<Data>;
}

export type KeybindEntries<Data extends DataKind> = BaseKeybindEntries<Data> &
	EntryList<Data, never, never>;
export type KeybindMeta = KeybindEntries<"meta">;
export type KeybindState = KeybindEntries<"value">;
export type KeybindValue = KeybindEntries<any>[keyof KeybindEntries<any>];

export const keybindMeta: KeybindMeta = {
	// Order modal
	newOrder: { type: "keybind" },
	editOrder: { type: "keybind" },
	closeOrder: { type: "keybind" },
	copyOrder: { type: "keybind" },

	// Order colors
	color1: { type: "keybind" },
	color2: { type: "keybind" },
	color3: { type: "keybind" },
	color4: { type: "keybind" },
	color5: { type: "keybind" },
	color6: { type: "keybind" },
	color7: { type: "keybind" },
	color8: { type: "keybind" },
	color9: { type: "keybind" },
	color10: { type: "keybind" },

	// Points
	addPoint: { type: "keybind" },
	insertPoint: { type: "keybind" },
	editPoint: { type: "keybind" },
	deletePoint: { type: "keybind" },

	// Order tabs
	tab1: { type: "keybind" },
	tab2: { type: "keybind" },
	tab3: { type: "keybind" },
	tab4: { type: "keybind" },
	tab5: { type: "keybind" },
	tab6: { type: "keybind" },
	tab7: { type: "keybind" },
	tab8: { type: "keybind" },
	tab9: { type: "keybind" },
	tab10: { type: "keybind" },
	tab11: { type: "keybind" },
	tab12: { type: "keybind" },

	// Search filter
	searchFilterStreet: { type: "keybind" },
	searchFilterObjects: { type: "keybind" },
	searchFilterLocalObjects: { type: "keybind" },
};

export const keybindGroups: EntryGroup<
	BaseKeybindEntries<any>,
	"settings.interface.keybinds.groups."
>[] = [
	{
		title: ["settings.interface.keybinds.groups.orderPage"],
		entryKeys: [
			"newOrder",
			"editOrder",
			"closeOrder",
			"copyOrder",
			"addPoint",
			"insertPoint",
			"editPoint",
			"deletePoint",
		],
	},
	{
		title: [
			"settings.interface.keybinds.groups.orderPage",
			"settings.interface.keybinds.groups.colors",
		],
		entryKeys: [
			"color1",
			"color2",
			"color3",
			"color4",
			"color5",
			"color6",
			"color7",
			"color8",
			"color9",
			"color10",
		],
	},
	{
		title: [
			"settings.interface.keybinds.groups.orderPage",
			"settings.interface.keybinds.groups.orderModal",
		],
		entryKeys: [
			"tab1",
			"tab2",
			"tab3",
			"tab4",
			"tab5",
			"tab6",
			"tab7",
			"tab8",
			"tab9",
			"tab10",
			"tab11",
			"tab12",
		],
	},
	{
		title: [
			"settings.interface.keybinds.groups.orderPage",
			"settings.interface.keybinds.groups.orderModal",
			"settings.interface.keybinds.groups.pointModal",
		],
		entryKeys: [
			"searchFilterStreet",
			"searchFilterObjects",
			"searchFilterLocalObjects",
		],
	},
];

const initialState: KeybindState = {
	// Order modal
	newOrder: ["F5"],
	editOrder: ["F9"],
	closeOrder: ["Delete"],
	copyOrder: ["F6"],

	// Order colors
	color1: ["Control", "Digit1"],
	color2: ["Control", "Digit2"],
	color3: ["Control", "Digit3"],
	color4: ["Control", "Digit4"],
	color5: ["Control", "Digit5"],
	color6: ["Control", "Digit6"],
	color7: ["Control", "Digit7"],
	color8: ["Control", "Digit8"],
	color9: ["Control", "Digit9"],
	color10: ["Control", "Digit0"],

	// Points
	addPoint: ["Insert"],
	insertPoint: ["KeyI"],
	editPoint: ["KeyE"],
	deletePoint: ["Shift", "Delete"],

	// Order tabs
	tab1: ["F1"],
	tab2: ["F2"],
	tab3: ["F3"],
	tab4: ["F4"],
	tab5: ["F5"],
	tab6: ["F6"],
	tab7: ["F7"],
	tab8: ["F8"],
	tab9: ["F9"],
	tab10: ["F10"],
	tab11: ["F11"],
	tab12: ["F12"],

	// Search filter
	searchFilterStreet: ["F1"],
	searchFilterObjects: ["F2"],
	searchFilterLocalObjects: ["F3"],
};

type Reducer<P> = CaseReducer<KeybindState, PayloadAction<P>>;

const setAll: Reducer<KeybindState> = (_, { payload }) => payload;
const resetDefaults: Reducer<void> = () => initialState;

const keybinds = createSlice({
	name: "keybinds",
	initialState,
	reducers: {
		setAll,
		resetDefaults,
	},
});

export default keybinds;
