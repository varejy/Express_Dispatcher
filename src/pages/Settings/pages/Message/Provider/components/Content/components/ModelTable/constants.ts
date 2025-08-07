interface Column {
	id: string;
	label: string;
}

export const columns: Column[] = [
	{
		id: "name",
		label: "Название",
	},
	{
		id: "alphaName",
		label: "Альфа имя",
	},
	{
		id: "status",
		label: "Статус",
	},
	{
		id: "company",
		label: "Компания / филиал",
	},
];

export const defaultColumnIds = ["name", "alphaName", "status", "company"];

export const statusToName = {
	active: "Основной",
	blocked: "Резервный",
	dismissed: "Отключен",
};

export default { columns, defaultColumnIds, statusToName };
