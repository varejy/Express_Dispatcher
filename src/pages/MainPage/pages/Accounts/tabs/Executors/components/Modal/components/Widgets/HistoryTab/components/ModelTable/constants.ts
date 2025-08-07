interface Column {
	id: string;
	label: string;
}

export const columns: Column[] = [
	{
		id: "date",
		label: "Дата",
	},
	{
		id: "action",
		label: "Действие",
	},
	{
		id: "user",
		label: "Назначил",
	},
	{
		id: "comment",
		label: "Комментарий",
	},
];

export const defaultColumnIds = ["user", "action", "comment", "date"];

export default { columns, defaultColumnIds };
