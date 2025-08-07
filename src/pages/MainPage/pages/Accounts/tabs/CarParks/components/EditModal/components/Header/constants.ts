import { Option } from "uikit";

export const tabs: Option<string>[] = [
	{
		key: "main",
		value: "main",
		label: "Основная",
	},
	{
		key: "user-select",
		value: "user-select",
		label: "Пользователи",
	},
	{
		key: "executor-select",
		value: "executor-select",
		label: "Исполнители",
	},
	{
		key: "car-select",
		value: "car-select",
		label: "Транспорт",
	},
	{
		key: "history",
		value: "history",
		label: "История",
	},
];

export default {
	tabs,
};
