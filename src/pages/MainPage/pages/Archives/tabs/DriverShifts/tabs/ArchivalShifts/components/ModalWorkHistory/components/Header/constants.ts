import { Option } from "uikit";

export const tabs: Option<string>[] = [
	{
		key: "main",
		value: "main",
		label: "Основная",
	},
	{
		key: "passport",
		value: "passport",
		label: "Паспорт",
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
	{
		key: "access",
		value: "access",
		label: "Доступ",
	},
];

export default {
	tabs,
};
