/* eslint-disable no-param-reassign */
import { CaseReducer, PayloadAction, createSlice } from "@reduxjs/toolkit";
import moment from "moment";
import Order from "../../../../types/Order";
import CompaniesAndTaxiServicesFilter from "../../../../components/CompaniesAndTaxiServicesFilter";
import { DateRangeLiteral } from "../../../../types/DataRange";
import { decompressRoute } from "../../../../utils/decompressRoute.util";
import { DEFAULT_PAGINATION, IPagination } from "../../OrdersPage";

interface State {
	activeOrderId: Order["id"] | null;
	loading: boolean;
	orders: Order[];
	pagination: IPagination;

	filter: {
		dateFrom: number;
		dateTo: number;
		searchQuery: string;
		companyFilter: CompaniesAndTaxiServicesFilter.Props["companies"];
		taxiServiceFilter: CompaniesAndTaxiServicesFilter.Props["taxiServices"];
	};

	dateRange: DateRangeLiteral;
}

const initialState: State = {
	activeOrderId: null,
	loading: false,
	orders: [],
	pagination: DEFAULT_PAGINATION,

	filter: {
		dateFrom: moment().startOf("day").toDate().getTime(),
		dateTo: moment().endOf("day").toDate().getTime(),
		searchQuery: "",
		companyFilter: ["all"],
		taxiServiceFilter: ["all"],
	},

	dateRange: {
		from: 0,
		to: 0,
	},
};

type Reducer<P> = CaseReducer<State, PayloadAction<P>>;

const setActiveOrder: Reducer<State["activeOrderId"]> = (
	state,
	{ payload },
) => {
	state.activeOrderId = payload;
};

const setLoading: Reducer<State["loading"]> = (state, { payload }) => {
	state.loading = payload;
};

const setOrders: Reducer<State["orders"]> = (state, { payload }) => {
	state.orders = payload;
};

const setPagination: Reducer<State["pagination"]> = (state, { payload }) => {
	state.pagination = payload;
};

const modifyFilter: Reducer<Partial<State["filter"]>> = (
	state,
	{ payload },
) => {
	state.filter = {
		...state.filter,
		...payload,
	};
};

const setDateRange: Reducer<State["dateRange"]> = (state, { payload }) => {
	state.dateRange = payload;
};

const archiveOrders = createSlice({
	name: "archiveOrders",
	initialState,
	reducers: {
		setActiveOrder,
		setLoading,
		setOrders,
		setPagination,
		modifyFilter,
		setDateRange,
	},
});

export default archiveOrders;
