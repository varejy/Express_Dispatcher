/* eslint-disable no-param-reassign */
import { CaseReducer, createSlice, PayloadAction } from "@reduxjs/toolkit";
import { Grid } from "uikit";

interface WidgetState {
	layout: Grid.Layout;
}

const initialState: WidgetState = {
	layout: [
		{
			indexes: ["table"],
			column: 0,
			row: 0,
			columns: 2,
			rows: 11,
			type: "grid",
		},
		{
			indexes: ["previewer"],
			column: 0,
			row: 11,
			columns: 2,
			rows: 9,
			type: "grid",
		},
		{
			indexes: ["map", "parking", "executors", "chat"],
			column: 2,
			row: 0,
			columns: 1,
			rows: 20,
			type: "grid",
		},
	],
};

type Reducer<P> = CaseReducer<WidgetState, PayloadAction<P>>;

const setLayout: Reducer<Grid.Layout> = (state, { payload }) => {
	console.log("action.setLayout:", payload);

	state.layout = payload;
};

const widgets = createSlice({
	name: "widgets",
	initialState,
	reducers: {
		setLayout,
	},
});

export default widgets;
