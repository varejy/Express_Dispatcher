import { Option } from "uikit";
import EditModal from "../..";

export const tabs: Option<EditModal.Tab>[] = [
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
		key: "addresses",
		value: "addresses",
		label: "Адреса",
	},
	{
		key: "orders",
		value: "orders",
		label: "заказы",
	},
	{
		key: "transactions",
		value: "transactions",
		label: "Транзакции",
	},
	{
		key: "rating",
		value: "rating",
		label: "Отзывы",
	},
	{
		key: "files",
		value: "files",
		label: "Файлы",
	},
	{
		key: "executors",
		value: "executors",
		label: "Исполнители",
	},
	{
		key: "access",
		value: "access",
		label: "Доступ",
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
