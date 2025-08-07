/* eslint-disable no-param-reassign */
import { SortType } from "rsuite-table";
import { LatLngLiteral } from "leaflet";

import { CaseReducer, PayloadAction, createSlice } from "@reduxjs/toolkit";
import {
	Accessor,
	TableColumn,
	defaultColumns,
} from "../../../components/Table/columns";
import Order from "../../../types/Order";
import { OrderType } from "../../constants/OrdersPage";
import SearchType from "../../../types/SearchType";

export interface IPagination {
	limit?: number;
	count: number;
	offset: number;
}
export interface OrderStatusContainer {
	items: Order[];
	/**
	 * @deprecated use pagination property instead
	 * */
	count: number;
	pagination: IPagination;
	loaded: boolean;
}

export interface OrderStatusContainers {
	live: OrderStatusContainer;
	closed: OrderStatusContainer;
	preliminary: OrderStatusContainer;
	all: OrderStatusContainer;
	executable: OrderStatusContainer;
}

export const DEFAULT_PAGINATION = {
	limit: undefined,
	count: 0,
	offset: 0,
};

const ORDERS_TEMPLATE: OrderStatusContainers = {
	live: {
		items: [],
		count: 0,
		loaded: false,
		pagination: DEFAULT_PAGINATION,
	},
	closed: {
		items: [],
		count: 0,
		loaded: false,
		pagination: DEFAULT_PAGINATION,
	},
	preliminary: {
		items: [],
		count: 0,
		loaded: false,
		pagination: DEFAULT_PAGINATION,
	},
	all: { items: [], count: 0, loaded: false, pagination: DEFAULT_PAGINATION },
	executable: {
		items: [],
		count: 0,
		loaded: false,
		pagination: DEFAULT_PAGINATION,
	},
};

interface Modal {
	label: string;
	type: string;
	position: string;
	groupId: string;
	visible: boolean;
	columnStart: number;
	rowStart: number;
	columnEnd: number;
	rowEnd: number;
}

interface ModalState {
	open: boolean;
	data: {
		cards: any[];
		activeCardId: number | null;
		dispatcherId: number | null;
	};
}

interface ColumnModal {
	open: boolean;
	data: Record<string, any>;
}

interface Companies {
	items: any[];
	pagination: Record<string, any>;
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
interface ActiveOrder extends Partial<Order> {
	points: Order["points"];
	distance: number;
}

interface TableOrderBy {
	column: Accessor;
	type: SortType;
}

interface FocusableOrder {
	id: number;
	createdAt: number;
}

interface OrderPageState {
	modal: ModalState;
	columnModal: ColumnModal;
	visibleTableColumnAccessors: Accessor[];
	companies: Companies;
	ordersFilterIds: number[];
	orders: OrderStatusContainers;
	activePoint: number;
	carsPosition: any;
	focusableOrder: FocusableOrder | null; // focus on order after create
	activeOrder: any; // ActiveOrder;
	tableOrderBy: TableOrderBy;
	searchTypes: SearchType | SearchType[];
	route: any;
	ordersType: OrderType;
	mapCenter: LatLngLiteral;
	modals: Modal[];
	columns: TableColumn[];
	executors: any[];
}

const initialState: OrderPageState = {
	modal: {
		open: false,
		data: {
			cards: [],
			activeCardId: null,
			dispatcherId: null,
		},
	},
	columnModal: {
		open: false,
		data: {},
	},
	visibleTableColumnAccessors: defaultColumns.map(
		(column) => column.accessor,
	),
	companies: { items: [], pagination: {} },
	ordersFilterIds: [],
	orders: ORDERS_TEMPLATE,
	activePoint: -1,
	carsPosition: [],
	focusableOrder: null, // focus on order after create
	activeOrder: {
		points: [],
		distance: 0,
		route: [],
	},
	tableOrderBy: {
		column: "id",
		type: "desc",
	},
	searchTypes: ["street"],
	route: [],
	ordersType: "live",
	mapCenter: { lat: 50.4501, lng: 30.5234 },
	modals: [
		{
			label: "Чат",
			type: "chat",
			position: "",
			groupId: "",
			visible: true,
			columnStart: 0,
			rowStart: 0,
			columnEnd: 0,
			rowEnd: 0,
		},
		{
			label: "Таблица",
			type: "table",
			position: "",
			groupId: "",
			visible: true,
			columnStart: 0,
			rowStart: 0,
			columnEnd: 0,
			rowEnd: 0,
		},
		{
			label: "Карта",
			type: "map",
			position: "",
			groupId: "",
			visible: true,
			columnStart: 0,
			rowStart: 0,
			columnEnd: 0,
			rowEnd: 0,
		},
		{
			label: "Стоянки",
			type: "parking",
			position: "",
			groupId: "",
			visible: true,
			columnStart: 0,
			rowStart: 0,
			columnEnd: 0,
			rowEnd: 0,
		},
		{
			label: "Исполнители",
			type: "executors",
			position: "",
			groupId: "",
			visible: true,
			columnStart: 0,
			rowStart: 0,
			columnEnd: 0,
			rowEnd: 0,
		},
		{
			label: "Софтфон",
			type: "softphone",
			position: "",
			groupId: "",
			visible: false,
			columnStart: 0,
			rowStart: 0,
			columnEnd: 0,
			rowEnd: 0,
		},
		{
			label: "Предпросмотр",
			type: "previewer",
			position: "",
			groupId: "",
			visible: true,
			columnStart: 0,
			rowStart: 0,
			columnEnd: 0,
			rowEnd: 0,
		},
	],
	columns: defaultColumns,
	executors: [],
};

type Reducer<P> = CaseReducer<OrderPageState, PayloadAction<P>>;
const setColumnModalOpen: Reducer<boolean> = (state, { payload }) => {
	state.columnModal.open = payload;
};

const setColumnModalData: Reducer<ColumnModal["data"]> = (
	state,
	{ payload },
) => {
	state.columnModal.data = payload;
};

const setVisibleColumns: Reducer<Accessor[]> = (state, { payload }) => {
	state.visibleTableColumnAccessors = payload;
};

const setModalOpen: Reducer<boolean> = (state, { payload }) => {
	state.modal.open = payload;
};

const setModalData: Reducer<ModalState["data"]> = (state, { payload }) => {
	state.modal.data = payload;
};

const setSearchTypes: Reducer<SearchType | SearchType[]> = (
	state,
	{ payload },
) => {
	state.searchTypes = payload;
};

const setColumns: Reducer<TableColumn[]> = (state, { payload }) => {
	state.columns = payload;
};

const modifyColumn: Reducer<{
	accessor: Accessor;
	data: Partial<TableColumn>;
}> = (state, { payload }) => {
	const index = state.columns.findIndex(
		(c) => c.accessor === payload.accessor,
	);

	if (index !== -1)
		state.columns[index] = {
			...state.columns[index],
			...payload.data,
			accessor: payload.accessor,
		};
};

const modals: Reducer<Modal[]> = (state, { payload }) => {
	state.modals = payload;
};

const setOrdersType: Reducer<OrderType> = (state, { payload }) => {
	state.ordersType = payload;
};

const setOrders: Reducer<OrderStatusContainers> = (state, { payload }) => {
	state.orders = payload;
};

const setFocusableOrder: Reducer<FocusableOrder | null> = (
	state,
	{ payload },
) => {
	state.focusableOrder = payload;
};

const setOrdersByTab: Reducer<{
	tab: keyof OrderStatusContainers;
	data: OrderStatusContainer;
}> = (state, { payload }) => {
	state.orders[payload.tab] = payload.data;
};

const setTableOrderBy: Reducer<TableOrderBy> = (state, { payload }) => {
	state.tableOrderBy = payload;
};

const setActivePoint: Reducer<number> = (state, { payload }) => {
	state.activePoint = payload;
};

const setMapCenter: Reducer<LatLngLiteral> = (state, { payload }) => {
	state.mapCenter = payload;
};

const setRoute: Reducer<any> = (state, { payload }) => {
	state.route = payload;
};

const setActiveOrder: Reducer<any> = (state, { payload }) => {
	state.activeOrder = payload;
};

const setModalVisible: Reducer<{
	type: any;
	visible: any;
}> = (state, { payload }) => {
	const newArray = state.modals.map((item) =>
		item.type === payload.type
			? { ...item, visible: payload.visible }
			: item,
	);

	state.modals = newArray;
};

const setFilteredOrdersID: Reducer<{ ids: number[] }> = (
	state,
	{ payload },
) => {
	state.ordersFilterIds = payload.ids;
};

const setCompanies: Reducer<Companies> = (state, { payload }) => {
	state.companies = payload;
};

const setCarsPosition: Reducer<any[]> = (state, { payload }) => {
	state.carsPosition = payload;
};

const setExecutors: Reducer<any[]> = (state, { payload }) => {
	state.executors = payload;
};

const orderPage = createSlice({
	name: "orderPageReducer",
	initialState,
	reducers: {
		setColumnModalOpen,
		setColumnModalData,
		setVisibleColumns,
		setModalOpen,
		setModalData,
		setSearchTypes,
		setColumns,
		modifyColumn,
		modals,
		setOrdersType,
		setOrders,
		setFocusableOrder,
		setOrdersByTab,
		setTableOrderBy,
		setActivePoint,
		setMapCenter,
		setRoute,
		setActiveOrder,
		setModalVisible,
		setFilteredOrdersID,
		setCompanies,
		setCarsPosition,
		setExecutors,
	},
});

export default orderPage;
