export type Accessor =
	| "index"
	| "id"
	| "status"
	| "orderNumber"
	| "rideNumber"
	| "totalRideCount"
	| "createDateOrder"
	| "createTimeOrder"
	| "firstCity"
	| "lastCity"
	| "firstAddress"
	| "lastAddress"
	| "firstSector"
	| "lastSector"
	| "contragent"
	| "company"
	| "service"
	| "fullName"
	| "phone"
	| "orderTime"
	| "executorCallSign"
	| "orderDate"
	| "idleTime"
	| "clientNote"
	| "driverNote"
	| "paymentMethod"
	| "phoneTopUpAmount"
	| "tariff"
	| "services"
	| "params"
	| "taxiClass"
	| "discount"
	| "transportationType";

export interface TableColumn {
	key: string;
	accessor: Accessor;
	isChecked: boolean;
	label: string;
	width?: number;
	resizable?: boolean;
	flexGrow?: number;
}

export const defaultColumns: TableColumn[] = [
	{
		key: "status",
		accessor: "status",
		isChecked: true,
		label: "Статус заказа",
		width: 60,
		resizable: true,
	},
	{
		key: "orderNumber",
		accessor: "orderNumber",
		isChecked: true,
		label: "Номер заказа",
		width: 60,
		resizable: true,
	},
	{
		key: "rideNumber",
		accessor: "rideNumber",
		isChecked: true,
		label: "Номер поездки",
		width: 60,
		resizable: true,
	},
	{
		key: "totalRideCount",
		accessor: "totalRideCount",
		isChecked: true,
		label: "Общее число поездок",
		width: 60,
		resizable: true,
	},
	{
		key: "createDateOrder",
		accessor: "createDateOrder",
		isChecked: true,
		label: "Дата создания заказа",
		width: 100,
		resizable: true,
	},
	{
		key: "createTimeOrder",
		accessor: "createTimeOrder",
		isChecked: true,
		label: "Время создания заказа",
		width: 80,
		resizable: true,
	},
	{
		key: "executorCallSign",
		accessor: "executorCallSign",
		isChecked: true,
		label: "Позывной исполнителя",
		width: 60,
		resizable: true,
	},
	{
		key: "firstCity",
		accessor: "firstCity",
		isChecked: true,
		label: "Населённый пункт (Начальная точка)",
		width: 100,
		resizable: true,
	},
	{
		key: "firstAddress",
		accessor: "firstAddress",
		isChecked: true,
		label: "Начальный адрес",
		width: 150,
		resizable: true,
	},
	{
		key: "firstSector",
		accessor: "firstSector",
		isChecked: true,
		label: "Начальный сектор",
		width: 100,
		resizable: true,
	},
	{
		key: "lastCity",
		accessor: "lastCity",
		isChecked: true,
		label: "Населённый пункт (Конечная точка)",
		width: 100,
		resizable: true,
	},
	{
		key: "lastAddress",
		accessor: "lastAddress",
		isChecked: true,
		label: "Конечный адрес",
		width: 150,
		resizable: true,
	},
	{
		key: "lastSector",
		accessor: "lastSector",
		isChecked: true,
		label: "Конечный сектор",
		width: 100,
		resizable: true,
	},
	{
		key: "phone",
		accessor: "phone",
		isChecked: true,
		label: "Телефон",
		width: 160,
		resizable: true,
	},
	{
		key: "fullName",
		accessor: "fullName",
		isChecked: true,
		label: "Клиент",
		width: 180,
		resizable: true,
	},
	{
		key: "contragent",
		accessor: "contragent",
		isChecked: true,
		label: "Контрагент",
		width: 100,
		resizable: true,
	},
	{
		key: "company",
		accessor: "company",
		isChecked: true,
		label: "Компания",
		width: 100,
		resizable: true,
	},
	{
		key: "service",
		accessor: "service",
		isChecked: true,
		label: "Филиал",
		width: 100,
		resizable: true,
	},

	{
		key: "orderTime",
		accessor: "orderTime",
		isChecked: true,
		label: "Время заказа",
		width: 100,
		resizable: true,
	},
	{
		key: "orderDate",
		accessor: "orderDate",
		isChecked: true,
		label: "Дата заказа",
		width: 100,
		resizable: true,
	},
	{
		key: "idleTime",
		accessor: "idleTime",
		isChecked: true,
		label: "Время простоя",
		width: 100,
		resizable: true,
	},
	{
		key: "clientNote",
		accessor: "clientNote",
		isChecked: true,
		label: "Примечания",
		width: 100,
		resizable: true,
	},
	{
		key: "driverNote",
		accessor: "driverNote",
		isChecked: true,
		label: "Примечания для водителя",
		width: 150,
		resizable: true,
	},
	{
		key: "paymentMethod",
		accessor: "paymentMethod",
		isChecked: true,
		label: "Оплата",
		width: 100,
		resizable: true,
	},
	{
		key: "phoneTopUpAmount",
		accessor: "phoneTopUpAmount",
		isChecked: true,
		label: "Пополнение мобильного",
		width: 80,
		resizable: true,
	},
	{
		key: "tariff",
		accessor: "tariff",
		isChecked: true,
		label: "Тариф",
		width: 100,
		resizable: true,
	},
	{
		key: "services",
		accessor: "services",
		isChecked: true,
		label: "Услуги",
		width: 100,
		resizable: true,
	},
	{
		key: "params",
		accessor: "params",
		isChecked: true,
		label: "Параметры",
		width: 100,
		resizable: true,
	},
	{
		key: "taxiClass",
		accessor: "taxiClass",
		isChecked: true,
		label: "Класс",
		width: 100,
		resizable: true,
	},
	{
		key: "discount",
		accessor: "discount",
		isChecked: true,
		label: "Дисконт",
		width: 100,
		resizable: true,
	},
	{
		key: "transportationType",
		accessor: "transportationType",
		isChecked: true,
		label: "Транспортный тип",
		flexGrow: 1,
	},
];
