interface Column {
	id: string;
	label: string;
}

export const columns: Column[] = [
	{
		id: "active",
		label: "Активность",
	},
	{
		id: "name",
		label: "Название",
	},
	{
		id: "openAndCloseType",
		label: "Режим открытия/закрытия смены",
	},
	{
		id: "taxiServices",
		label: "Филиалы",
	},
	{
		id: "createdAt",
		label: "Дата создания",
	},
];

export const defaultColumnIds = [
	"active",
	"name",
	"openAndCloseType",
	"taxiServices",
	"createdAt",
];

export default { columns, defaultColumnIds };
