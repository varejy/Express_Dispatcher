interface Column {
	id: string;
	label: string;
}

export interface DriverShiftsData {
	name: string;
	surname: string;
	callSign: string;
	car: string;
	governmentNumber: string;
	garageNumber: string;
	color: string;
	carParks: string;
	startDate: string;
	endDate: string;
	userStartedShift: string;
	userEndedShift: string;
	driverStartedShift: string;
	driverEndedShift: string;
	lastCompletedOrderDate: string;
	rating: string;
}

export const columns: Column[] = [
	{
		id: "name",
		label: "Имя",
	},
	{
		id: "surname",
		label: "Фамилия",
	},
	{
		id: "callSign",
		label: "Позывной",
	},
	{
		id: "car",
		label: "Автомобиль",
	},
	{
		id: "governmentNumber",
		label: "Гос.номер",
	},
	{
		id: "garageNumber",
		label: "Гаражный номер",
	},
	{
		id: "color",
		label: "Цвет",
	},
	{
		id: "carParks",
		label: "Автопарки",
	},
	{
		id: "startDate",
		label: "Дата начала",
	},
	{
		id: "endDate",
		label: "Дата конца",
	},
	{
		id: "userStartedShift",
		label: "Пользователь начал смену",
	},
	{
		id: "userEndedShift",
		label: "Пользователь завершил смену",
	},
	{
		id: "driverStartedShift",
		label: "Водитель начал смену",
	},
	{
		id: "driverEndedShift",
		label: "Водитель завершил смену",
	},
	// {
	// 	id: "lastCompletedOrderDate",
	// 	label: "Дата последнего выполненого заказа",
	// },
	{
		id: "rating",
		label: "Рейтинг",
	},
];

export const defaultColumnNames = [
	"Имя",
	"Фамилия",
	"Позывной",
	"Автомобиль",
	"Гос.номер",
	"Гаражный номер",
	"Цвет",
	"Автопарки",
	"Дата начала",
	"Дата конца",
	"Пользователь начал смену",
	"Пользователь завершил смену",
	"Водитель начал смену",
	"Водитель завершил смену",
	"Дата последнего выполненого заказа",
	"Рейтинг",
];

export const defaultColumnIds = [
	"name",
	"surname",
	"callSign",
	"car",
	"governmentNumber",
	"garageNumber",
	"color",
	"carParks",
	"startDate",
	"endDate",
	"userStartedShift",
	"userEndedShift",
	"driverStartedShift",
	"driverEndedShift",
	"lastCompletedOrderDate",
	"rating",
];

export const statusToName = {
	active: "Основной",
	blocked: "Резервный",
	dismissed: "Отключен",
};
