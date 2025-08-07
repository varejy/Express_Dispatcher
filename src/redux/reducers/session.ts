/* eslint-disable no-param-reassign */
import { CaseReducer, createSlice, PayloadAction } from "@reduxjs/toolkit";

export const testData = {
	account: {
		loading: false,
		data: null,
		id: "097",
		userName: "Test Testov",
		cityOfTaxiService: "Киев",
		theme: {
			headerBgColor: "rgba(33, 51, 63, 1)",
		},
	},
	authenticated: false,
	errorAuthenticated: false,
	token: null,
	globalLang: "ru",
	softFon: {
		visible: false,
		sizeIsBig: false,
	},
};

interface State {
	token?: {
		value: string;
		userId: string;
		type: "DISPATCHER" | "EXECUTOR" | "UNKNOWN";
	};
}

type Reducer<Payload> = CaseReducer<State, PayloadAction<Payload>>;

const setToken: Reducer<State["token"]> = (state, { payload }) => {
	state.token = payload;
};

const initialState: State = {};

const session = createSlice({
	name: "session",
	initialState,
	reducers: {
		setToken,
	},
});

export default session;
