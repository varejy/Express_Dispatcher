import { Option } from "uikit";
import Client from "../../../../../../../../../../services/Client";

export const statuses: Option<Client.Status>[] = [
	{
		key: "active",
		value: "active",
		label: "Активный",
	},
	{
		key: "blacklist_ban",
		value: "blacklist_ban",
		label: "blacklist_ban",
	},
	{
		key: "blacklist_warning",
		value: "blacklist_warning",
		label: "blacklist_warning",
	},
	{
		key: "blocked",
		value: "blocked",
		label: "Заблокирован",
	},
];

export default {
	statuses,
};
