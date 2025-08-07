import { Option } from "uikit";

export const statuses: Option<"active" | "blocked" | "dismissed">[] = [
	{
		key: "active",
		value: "active",
		label: "Активный",
	},
	{
		key: "blocked",
		value: "blocked",
		label: "Заблокирован",
	},
	{
		key: "dismissed",
		value: "dismissed",
		label: "Уволен",
	},
];

export default {
	statuses,
};
