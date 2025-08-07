import { Option } from "uikit";

export const tabs: Option<
	"main" | "options" | "additional-data" | "executors" | "files" | "history"
>[] = [
	{
		key: "main",
		value: "main",
		label: "Основная",
	},
	{
		key: "options",
		value: "options",
		label: "Опции",
	},
	{
		key: "additional-data",
		value: "additional-data",
		label: "Доп. данные",
	},
	{
		key: "executors",
		value: "executors",
		label: "Исполнители",
	},
	{
		key: "files",
		value: "files",
		label: "Файлы",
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
