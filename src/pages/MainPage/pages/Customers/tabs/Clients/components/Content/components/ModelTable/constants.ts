import { TableColumn } from "../../../../../../../../../../redux/reducers/TableColumns";

export type ColumnID =
	| "id"
	| "fullName"
	| "phones"
	| "birthday"
	| "gender"
	| "email"
	| "clientGroup"
	| "mainLoyaltyProgram"
	| "additionalLoyaltyProgram"
	| "bonusCard"
	| "tariff"
	| "defaultCarClass"
	| "totalOrderCount"
	| "completedOrderCount"
	| "orderEstimationCount"
	| "canceledOrderCount"
	| "canceledOrderCountNoCarFound"
	| "balance"
	| "bonusBalance"
	| "bonusRides"
	| "status"
	| "notes";

export const COLUMNS: TableColumn<ColumnID>[] = [
	{
		id: "id",
		label: "tableColumns.customers.clients.id",
	},
	{
		id: "fullName",
		label: "tableColumns.customers.clients.fullName",
	},
	{
		id: "phones",
		label: "tableColumns.customers.clients.phones",
	},
	{
		id: "birthday",
		label: "tableColumns.customers.clients.birthday",
	},
	{
		id: "gender",
		label: "tableColumns.customers.clients.gender",
	},
	{
		id: "email",
		label: "tableColumns.customers.clients.email",
	},
	{
		id: "clientGroup",
		label: "tableColumns.customers.clients.clientGroup",
	},
	{
		id: "mainLoyaltyProgram",
		label: "tableColumns.customers.clients.mainLoyaltyProgram",
	},
	{
		id: "additionalLoyaltyProgram",
		label: "tableColumns.customers.clients.additionalLoyaltyProgram",
	},
	{
		id: "bonusCard",
		label: "tableColumns.customers.clients.bonusCard",
	},
	{
		id: "tariff",
		label: "tableColumns.customers.clients.tariff",
	},
	{
		id: "defaultCarClass",
		label: "tableColumns.customers.clients.defaultCarClass",
	},
	{
		id: "totalOrderCount",
		label: "tableColumns.customers.clients.totalOrderCount",
	},
	{
		id: "completedOrderCount",
		label: "tableColumns.customers.clients.completedOrderCount",
	},
	{
		id: "orderEstimationCount",
		label: "tableColumns.customers.clients.orderEstimationCount",
	},
	{
		id: "canceledOrderCount",
		label: "tableColumns.customers.clients.canceledOrderCount",
	},
	{
		id: "canceledOrderCountNoCarFound",
		label: "tableColumns.customers.clients.canceledOrderCountNoCarFound",
	},
	{
		id: "balance",
		label: "tableColumns.customers.clients.balance",
	},
	{
		id: "bonusBalance",
		label: "tableColumns.customers.clients.bonusBalance",
	},
	{
		id: "bonusRides",
		label: "tableColumns.customers.clients.bonusRides",
	},
	{
		id: "status",
		label: "tableColumns.customers.clients.status",
	},
	{
		id: "notes",
		label: "tableColumns.customers.clients.notes",
	},
];

export const defaultColumnIds: ColumnID[] = [
	"fullName",
	"phones",
	"status",
	"email",
	"notes",
];

export const statusToName = {
	active: "Активный",
	blocked: "Заблокирован",
	dismissed: "Уволен",
};

export default { COLUMNS, defaultColumnIds, statusToName };
