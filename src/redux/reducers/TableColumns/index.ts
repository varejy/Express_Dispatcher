/* eslint-disable no-param-reassign */
import { createSlice, CaseReducer, PayloadAction } from "@reduxjs/toolkit";
import { SortType } from "rsuite-table";

// Column IDs //

const carClassColumnIds = [
	"checkbox",
	"active",
	"name",
	"company",
	"branch",
] as const;
type CarClassColumnId = (typeof carClassColumnIds)[number];

const vehicleTypeColumnIds = [
	"checkbox",
	"active",
	"name",
	"bodyType",
	"company",
	"branch",
] as const;
type VehicleTypeColumnId = (typeof vehicleTypeColumnIds)[number];

const colorColumnIds = [
	"checkbox",
	"active",
	"colorName",
	"assignedColor",
	"company",
	"branch",
] as const;
type ColorColumnId = (typeof colorColumnIds)[number];

const objectColumnIds = [
	"checkbox",
	"active",
	"name",
	"city",
	"street",
	"house",
	"coordinates",
	"company",
	"branch",
	"createdAt",
	"properties",
] as const;
type ObjectColumnId = (typeof objectColumnIds)[number];

const objectGroupColumnIds = [
	"checkbox",
	"active",
	"name",
	"company",
	"branch",
	"createdAt",
	"properties",
] as const;
type ObjectGroupColumnId = (typeof objectGroupColumnIds)[number];

const serviceColumnIds = [
	"checkbox",
	"active",
	"name",
	"company",
	"branch",
	"isExecutorRelated",
	"isVehicleRelated",
] as const;
type ServiceColumnId = (typeof serviceColumnIds)[number];

const executorColumnIds = [
	"checkbox",
	"fullName",
	"callSign",
	"phone",
	"company",
	"branch",
	"receiptDate",
	"responsibleEmployee",
	"notes",
] as const;
type ExecutorColumnId = (typeof executorColumnIds)[number];

const vehicleColumnIds = [
	"checkbox",
	"parkingNumber",
	"brand",
	"model",
	"class",
	"bodyType",
	"registrationDate",
	"responsibleEmployee",
	"company",
	"branch",
	"color",
	"notes",
] as const;
type VehicleColumnId = (typeof vehicleColumnIds)[number];

const archiveOrderColumnIds = [
	"id",
	"status",
	"orderNumber",
	"rideNumber",
	"totalRideCount",
	"createDateOrder",
	"createTimeOrder",
	"firstCity",
	"lastCity",
	"firstAddress",
	"lastAddress",
	"firstSector",
	"lastSector",
	"contragent",
	"company",
	"service",
	"fullName",
	"phone",
	"orderTime",
	"orderDate",
	"idleTime",
	"clientNote",
	"driverNote",
	"paymentMethod",
	"phoneTopUpAmount",
	"tariff",
	"services",
	"params",
	"taxiClass",
	"discount",
	"transportationType",
] as const;
type ArchiveOrderColumnId = (typeof archiveOrderColumnIds)[number];

// All Columns //

export interface TableColumn<ID = string> {
	id: ID;
	label: string;
}

interface TableColumns {
	carClasses: TableColumn<CarClassColumnId>[];
	vehicleTypes: TableColumn<VehicleTypeColumnId>[];
	colors: TableColumn<ColorColumnId>[];
	objects: TableColumn<ObjectColumnId>[];
	objectGroups: TableColumn<ObjectGroupColumnId>[];
	services: TableColumn<ServiceColumnId>[];
	executors: TableColumn<ExecutorColumnId>[];
	vehicles: TableColumn<VehicleColumnId>[];

	archiveOrders: TableColumn<ArchiveOrderColumnId>[];
}

export const defaultTableColumns: TableColumns = {
	carClasses: carClassColumnIds.map((id) => ({
		id,
		label: `tableColumns.carClasses.${id}`,
	})),
	vehicleTypes: vehicleTypeColumnIds.map((id) => ({
		id,
		label: `tableColumns.vehicleTypes.${id}`,
	})),
	colors: colorColumnIds.map((id) => ({
		id,
		label: `tableColumns.colors.${id}`,
	})),
	objects: objectColumnIds.map((id) => ({
		id,
		label: `tableColumns.objects.${id}`,
	})),
	objectGroups: objectGroupColumnIds.map((id) => ({
		id,
		label: `tableColumns.objectGroups.${id}`,
	})),
	services: serviceColumnIds.map((id) => ({
		id,
		label: `tableColumns.services.${id}`,
	})),
	executors: executorColumnIds.map((id) => ({
		id,
		label: `tableColumns.executors.${id}`,
	})),
	vehicles: vehicleColumnIds.map((id) => ({
		id,
		label: `tableColumns.vehicles.${id}`,
	})),

	archiveOrders: archiveOrderColumnIds.map((id) => ({
		id,
		label: `tableColumns.archiveOrders.${id}`,
	})),
};

// Visible Column IDs //

export interface VisibleTableColumns {
	carClasses: CarClassColumnId[];
	vehicleTypes: VehicleTypeColumnId[];
	colors: ColorColumnId[];
	objects: ObjectColumnId[];
	objectGroups: ObjectGroupColumnId[];
	services: ServiceColumnId[];
	executors: ExecutorColumnId[];
	vehicles: VehicleColumnId[];

	archiveOrders: ArchiveOrderColumnId[];
}

export const defaultVisibleTableColumns: VisibleTableColumns = {
	carClasses: carClassColumnIds as unknown as CarClassColumnId[],
	vehicleTypes: vehicleTypeColumnIds as unknown as VehicleTypeColumnId[],
	colors: colorColumnIds as unknown as ColorColumnId[],
	objects: objectColumnIds as unknown as ObjectColumnId[],
	objectGroups: objectGroupColumnIds as unknown as ObjectGroupColumnId[],
	services: serviceColumnIds as unknown as ServiceColumnId[],
	executors: executorColumnIds as unknown as ExecutorColumnId[],
	vehicles: vehicleColumnIds as unknown as VehicleColumnId[],

	archiveOrders: archiveOrderColumnIds as unknown as ArchiveOrderColumnId[],
};

// Table Sort //

interface SortMethod<ID = string> {
	type: SortType;
	column: ID;
}

interface TableSortMethods {
	archiveOrders: SortMethod<ArchiveOrderColumnId>;
}

// Column Widths //

type ColumnWidths<ID extends string = string> = Partial<Record<ID, number>>;
interface TableWidths {
	archiveOrders: ColumnWidths<ArchiveOrderColumnId>;
}

const tableWidths: TableWidths = {
	archiveOrders: {
		status: 60,
		orderNumber: 60,
		rideNumber: 60,
		totalRideCount: 60,
		createDateOrder: 100,
		createTimeOrder: 80,
		firstSector: 100,
		lastSector: 100,
		firstCity: 100,
		lastCity: 100,
		firstAddress: 150,
		lastAddress: 150,
		contragent: 100,
		company: 100,
		service: 100,
		fullName: 180,
		phone: 160,
		orderTime: 100,
		orderDate: 100,
		idleTime: 100,
		clientNote: 100,
		driverNote: 150,
		paymentMethod: 100,
		phoneTopUpAmount: 80,
		tariff: 100,
		services: 100,
		params: 100,
		taxiClass: 100,
		discount: 100,
	},
};

// Slice State //

interface TableColumnsState {
	visible: VisibleTableColumns;
	sort: TableSortMethods;
	widths: TableWidths;
}

const initialState: TableColumnsState = {
	visible: defaultVisibleTableColumns,
	sort: {
		archiveOrders: {
			column: "id",
			type: "desc",
		},
	},
	widths: tableWidths,
};

// Reducers //

type Reducer<P> = CaseReducer<TableColumnsState, PayloadAction<P>>;

function setVisibleColumns<TableKey extends keyof TableColumnsState["visible"]>(
	state: TableColumnsState,
	action: {
		payload: {
			table: TableKey;
			columns: TableColumnsState["visible"][TableKey];
		};
		type: string;
	},
) {
	state.visible[action.payload.table] = action.payload.columns;
}

function modifySortMethod<TableKey extends keyof TableColumnsState["sort"]>(
	state: TableColumnsState,
	action: {
		payload: {
			table: TableKey;
			method: Partial<TableColumnsState["sort"][TableKey]>;
		};
		type: string;
	},
) {
	state.sort[action.payload.table] = {
		...state.sort[action.payload.table],
		...action.payload.method,
	};
}

function setColumnWidth<TableKey extends keyof TableColumnsState["widths"]>(
	state: TableColumnsState,
	action: {
		payload: {
			table: TableKey;
			column: keyof TableColumnsState["widths"][TableKey];
			width: TableColumnsState["widths"][TableKey][typeof action.payload.column];
		};
		type: string;
	},
) {
	state.widths[action.payload.table][action.payload.column] =
		action.payload.width;
}

// Slice //

const tableColumns = createSlice({
	name: "tableColumns",
	initialState,
	reducers: {
		setVisibleColumns,
		modifySortMethod,
		setColumnWidth,
	},
});

export default tableColumns;
