import { Option } from "uikit";

export const statuses: Option<"main" | "reserve" | "disabled">[] = [
	{
		key: "main",
		value: "main",
		label: "Основной",
	},
	{
		key: "reserve",
		value: "reserve",
		label: "Резервный",
	},
	{
		key: "disabled",
		value: "disabled",
		label: "Отключен",
	},
];

export default {
	statuses,
};
