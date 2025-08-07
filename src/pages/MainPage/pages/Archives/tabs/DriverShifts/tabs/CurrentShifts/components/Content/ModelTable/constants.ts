interface Column {
	id: string;
	label: string;
}

export interface DriverShiftsData {
	name: string;
	surname: string;
	callSign: string;
	car: string;
	registrationNumber: string;
	garageNumber: string;
	color: string;
	carParks: string;
	openedAt: string;
	userStartedShift: string;
	status: string;
	stateSetDate: string;
	currentParking: string;
	parkingNumber: string;
	registrationDateOnParking: string;
	positionLatitude: string;
	positionLongitude: string;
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
		id: "registrationNumber",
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
		id: "openedAt",
		label: "Дата начала",
	},
	{
		id: "userStartedShift",
		label: "Пользователь начал смену",
	},
	{
		id: "status",
		label: "Статус",
	},
	{
		id: "stateSetDate",
		label: "Дата установки состояния",
	},
	{
		id: "currentParking",
		label: "Текущая стоянка",
	},
	{
		id: "parkingNumber",
		label: "Номер на стоянке",
	},
	{
		id: "registrationDateOnParking",
		label: "Дата регистрации на стоянке",
	},
	{
		id: "positionLatitude",
		label: "Положение широта",
	},
	{
		id: "positionLongitude",
		label: "Положение долгота",
	},
	{
		id: "lastCompletedOrderDate",
		label: "Дата последнего выполненого заказа",
	},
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
	"Пользователь начал смену",
	"Статус",
	"Дата установки состояния",
	"Текущая стоянка",
	"Номер на стоянке",
	"Дата регистрации на стоянке",
	"Положение широта",
	"Положение долгота",
	"Дата последнего выполненого заказа",
	"Рейтинг",
];

export const defaultColumnIds = [
	"name",
	"surname",
	"callSign",
	"car",
	"registrationNumber",
	"garageNumber",
	"color",
	"carParks",
	"openedAt",
	"userStartedShift",
	"status",
	"stateSetDate",
	"currentParking",
	"parkingNumber",
	"registrationDateOnParking",
	"positionLatitude",
	"positionLongitude",
	"lastCompletedOrderDate",
	"rating",
];

export const statusToName = {
	active: "Основной",
	blocked: "Резервный",
	dismissed: "Отключен",
};
