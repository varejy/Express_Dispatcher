interface Column {
	id: string;
	label: string;
}

export const columns: Column[] = [
	{
		id: "fullName",
		label: "ФИО",
	},
	{
		id: "phone",
		label: "Телефон",
	},
	{
		id: "alias",
		label: "Позывной",
	},
	{
		id: "role",
		label: "Должность",
	},
	{
		id: "status",
		label: "Статус",
	},
	{
		id: "registeredAt",
		label: "Дата регистрации",
	},
	{
		id: "access",
		label: "Доступ",
	},
	{
		id: "birthAt",
		label: "Дата рождения",
	},
];

export const defaultColumnIds = [
	"fullName",
	"phone",
	"alias",
	"role",
	"status",
	"registeredAt",
	"access",
];

export const statusToName = {
	active: "Активный",
	blocked: "Заблокирован",
	dismissed: "Уволен",
};

export default { columns, defaultColumnIds, statusToName };
