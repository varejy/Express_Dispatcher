import { Option } from "uikit";

export const tabs: Option<string>[] = [
	{
		key: "main",
		value: "main",
		label: "Основная",
	},
	{
		key: "history",
		value: "history",
		label: "История",
	},
];

export const tabsForUser: Option<string>[] = [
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
		key: "permission-select",
		value: "permission-select",
		label: "Права",
	},
	{
		key: "history",
		value: "history",
		label: "История",
	},
];

export const tabsForExecutor: Option<string>[] = [
	{
		key: "main",
		value: "main",
		label: "Основная",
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
