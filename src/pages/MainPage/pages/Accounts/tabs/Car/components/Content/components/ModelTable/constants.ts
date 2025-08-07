interface Column {
	id: string;
	label: string;
}

export const columns: Column[] = [
	{
		id: "parkNumber",
		label: "Парковый номер",
	},
	{
		id: "brand",
		label: "Марка",
	},
	{
		id: "model",
		label: "Модель",
	},
	{
		id: "class",
		label: "Класс",
	},
	{
		id: "bodyType",
		label: "Тип кузова",
	},
	{
		id: "registeredAt",
		label: "Дата регистрации",
	},
	{
		id: "responsibleDispatcher",
		label: "Ответственный сотрудник",
	},
	{
		id: "company",
		label: "Компания",
	},
	{
		id: "taxiService",
		label: "Филиал",
	},
	{
		id: "color",
		label: "Цвет",
	},
	{
		id: "notes",
		label: "Заметки",
	},
];

export const defaultColumnIds = [
	"parkNumber",
	"brand",
	"model",
	"class",
	"bodyType",
	"registeredAt",
	"responsibleDispatcher",
	"company",
	"taxiService",
	"color",
	"notes",
];

export default { columns, defaultColumnIds };
