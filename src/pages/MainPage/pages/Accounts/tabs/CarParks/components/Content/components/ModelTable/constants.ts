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
		id: "taxiServices",
		label: "Филиалы",
	},
	{
		id: "createdAt",
		label: "Дата создания",
	},
];

export const defaultColumnIds = ["active", "name", "taxiServices", "createdAt"];

export default { columns, defaultColumnIds };
