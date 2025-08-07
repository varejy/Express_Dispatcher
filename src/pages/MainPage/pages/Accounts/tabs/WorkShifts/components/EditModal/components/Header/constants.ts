import { Option } from "uikit";

export const tabs: Option<string>[] = [
	{
		key: "main",
		value: "main",
		label: "Основная",
	},
	{
		key: "schedules",
		value: "schedules",
		label: "Графики работы",
	},
	{
		key: "executor-select",
		value: "executor-select",
		label: "Исполнители",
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
