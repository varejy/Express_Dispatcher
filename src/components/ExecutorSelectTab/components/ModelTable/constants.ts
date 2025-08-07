interface Column {
	id: string;
	label: string;
}

export const columns: Column[] = [
	{
		id: "fullName",
		label: "Дата",
	},
	{
		id: "roles",
		label: "Должности",
	},
	{
		id: "alias",
		label: "Действие",
	},
	{
		id: "access",
		label: "Назначил",
	},
];

export const defaultColumnIds = ["fullName", "roles", "alias", "access"];

export default { columns, defaultColumnIds };
