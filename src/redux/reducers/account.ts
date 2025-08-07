/* eslint-disable no-param-reassign */

import { CaseReducer, createSlice, PayloadAction } from "@reduxjs/toolkit";

interface User {
	id: string;
	login: string;
	person: Person;
	updatedAt: Date;
	defaultTaxiService: any;
}

interface Person {
	id: number;

	surname: string;
	fatherName: string;

	birthday: null;

	country: null;
	city: null;
	address: null;

	name: string;
	emails: Email[];
	phones: Phone[];

	createdAt: Date;
	updatedAt: Date;
	deletedAt: Date | null;
}

interface Email {
	id: number;

	group: number;

	value: string;

	createdAt: Date;
	updatedAt: Date;
	deletedAt: Date | null;
}

interface Phone {
	id: number;

	group: number;

	number: number;

	createdAt: Date;
	updatedAt: Date;
	deletedAt: Date | null;
}

interface State {
	user?: User;
	dispatchers?: User[];
}

type Reducer<Payload> = CaseReducer<State, PayloadAction<Payload>>;

const setUser: Reducer<State["user"]> = (state, { payload }) => {
	state.user = payload;
};
const setDispatchers: Reducer<State["dispatchers"]> = (state, { payload }) => {
	state.dispatchers = payload;
};

const initialState: State = {};

const account = createSlice({
	name: "account",
	initialState,
	reducers: {
		setUser,
		setDispatchers,
	},
});

export default account;
