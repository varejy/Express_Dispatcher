interface Column {
	id: string;
	label: string;
}

export const columns: Column[] = [
	{
		id: "id",
		label: "В приложении",
	},
	{
		id: "callSign",
		label: "Позывной",
	},
	{
		id: "company",
		label: "Компания",
	},
	{
		id: "taxiService",
		label: "Филиалы",
	},
	{
		id: "status",
		label: "Статус",
	},
	{
		id: "workingStatus",
		label: "Смены",
	},
];

export const defaultColumnIds = [
	"id",
	"callSign",
	"company",
	"taxiService",
	"status",
	"workingStatus",
];

export default { columns, defaultColumnIds };
