import { CaseReducer, PayloadAction, createSlice } from "@reduxjs/toolkit";

interface State {
	loading: boolean;
	data: DataItem[];
}

type Reducer<P> = CaseReducer<State, PayloadAction<P>>;

export interface DataItem {
	taxiService: {
		id: number;
		company: {
			id: number;
		};
	};
	active: boolean;
	activeModeDelay: number;
	addPlus: boolean;
	alphaName: string;
	connectTimeout: number;
	description: string;
	destAddrNpi: string;
	destAddrTon: string;
	enquireLink: number;
	host: string;
	id: number;
	isActiveMode: boolean;
	isConnectTimeout: boolean;
	isDefault: boolean;
	isEnquireLink: boolean;
	isPassiveMode: boolean;
	isPassiveModeDelay: boolean;
	isRequestsLimiter: boolean;
	isSystemType: boolean;
	login: string;
	maxRequests: number;
	maxRequestsTime: number;
	name: string;
	passiveModeDelay: number;
	password: string;
	port: number;
	smsMessages: any[];
	sourceAddrNpi: string;
	sourceAddrTon: string;
	systemType: string;
	v: number;
}

const initialState: State = {
	loading: false,
	data: [],
};

const setData: Reducer<State["data"]> = (state, { payload }) => {
	state.data = payload;
};

const messageProviderSms = createSlice({
	name: "messageProviderSms",
	initialState,
	reducers: {
		setData,
	},
});

export default messageProviderSms;
