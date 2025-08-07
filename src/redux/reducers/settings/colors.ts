import { CaseReducer, createSlice, PayloadAction } from "@reduxjs/toolkit";
import {
	ColorEntry,
	DataKind,
	EntryGroup,
	EntryList,
} from "../../../types/settingEntries";

export interface BaseColorEntries<Data extends DataKind> {
	activeOrder: ColorEntry<Data>;

	color1: ColorEntry<Data>;
	color2: ColorEntry<Data>;
	color3: ColorEntry<Data>;
	color4: ColorEntry<Data>;
	color5: ColorEntry<Data>;
	color6: ColorEntry<Data>;
	color7: ColorEntry<Data>;
	color8: ColorEntry<Data>;
	color9: ColorEntry<Data>;
	color10: ColorEntry<Data>;
}

export const colorGroups: EntryGroup<
	BaseColorEntries<any>,
	"settings.interface.colors.groups."
>[] = [
	{
		title: [],
		entryKeys: ["activeOrder"],
	},
	{
		title: ["settings.interface.colors.groups.orderColors"],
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
];

export type ColorEntries<Data extends DataKind> = BaseColorEntries<Data> &
	EntryList<DataKind, never, never>;
export type ColorMeta = ColorEntries<"meta">;
export type ColorState = ColorEntries<"value">;
export type ColorValue = ColorEntries<any>[keyof ColorEntries<any>];

const colorPicker: ColorEntry<"meta"> = {
	type: "color",
};

export const colorMeta: ColorMeta = {
	activeOrder: colorPicker,

	color1: colorPicker,
	color2: colorPicker,
	color3: colorPicker,
	color4: colorPicker,
	color5: colorPicker,
	color6: colorPicker,
	color7: colorPicker,
	color8: colorPicker,
	color9: colorPicker,
	color10: colorPicker,
};

const initialState: ColorState = {
	activeOrder: "#0080ff7f",

	color1: "#ffffffff",
	color2: "#ffffffff",
	color3: "#ffffffff",
	color4: "#ffffffff",
	color5: "#ffffffff",
	color6: "#ffffffff",
	color7: "#ffffffff",
	color8: "#ffffffff",
	color9: "#ffffffff",
	color10: "#ffffffff",
};

type Reducer<P> = CaseReducer<ColorState, PayloadAction<P>>;

const setAll: Reducer<ColorState> = (_, { payload }) => payload;
const resetDefaults: Reducer<void> = () => initialState;

const colors = createSlice({
	name: "colors",
	initialState,
	reducers: {
		setAll,
		resetDefaults,
	},
});

export default colors;
