/* eslint-disable no-param-reassign */
import { createSlice } from "@reduxjs/toolkit";

type OrdersType = { columns: { id: string; label: string }[] };

const initialState: OrdersType = {
	columns: [
		{ id: "1", label: "Название" },
		{ id: "2", label: "Компания / филиал" },
	],
};

const orders = createSlice({
	name: "orders",
	initialState,
	reducers: {
		changeColumns(state: OrdersType, { payload }) {
			state.columns = payload.columns;
		},
		resetDefaults(state: OrdersType) {
			state.columns = initialState.columns;
		},
	},
});

export default orders;
export const { changeColumns, resetDefaults } = orders.actions;
