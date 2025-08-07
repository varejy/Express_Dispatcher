/* eslint-disable no-shadow */

import React, {
	Dispatch,
	RefAttributes,
	memo,
	useCallback,
	useEffect,
	useMemo,
	useState,
} from "react";
import { Option, Select, react } from "uikit";
import { useTranslation } from "react-i18next";
import LabeledField from "../../../../../../../../../../../../../../../../../components/LabeledField";
import useObjectEditor from "../../../../../../../../../../../../../../../../../hooks/useObjectEditor";
import InternalController from "./Controller";
import Client from "../../../../../../../../../../../../../../../../../services/Client";

declare namespace StatusSelect {
	type Ref = InternalController;

	type Controller = InternalController;

	interface Value {
		status: Client.Status;
	}

	interface PropsBase {
		value: Value;
		onChange: Dispatch<Value>;
	}

	type Props = PropsBase & RefAttributes<Ref>;
}

const options: Option<Client.Status>[] = [
	{
		key: "active",
		label: "userStatus.active",
		value: "active",
	},
	{
		key: "blacklist_warning",
		label: "userStatus.blacklist_warning",
		value: "blacklist_warning",
	},
	{
		key: "blacklist_ban",
		label: "userStatus.blacklist_ban",
		value: "blacklist_ban",
	},
	{
		key: "blocked",
		label: "userStatus.blocked",
		value: "blocked",
	},
];

const StatusSelectBase = react.withController<
	StatusSelect.PropsBase,
	StatusSelect.Controller
>(({ controller, value, onChange }) => {
	const { t } = useTranslation();
	const valueEditor = useObjectEditor(value, onChange);

	const status = valueEditor.useGetter("status");
	const setStatus = valueEditor.useSetter("status");

	const statusIsValid = useMemo(() => typeof status === "string", [status]);
	controller.setContext({ statusIsValid });

	const localizedOptions = useMemo<Option<Client.Status>[]>(
		() =>
			options.map((option) => ({
				...option,
				label: t(option.label),
			})),
		[t],
	);

	return (
		<LabeledField
			label={
				t(`mainPage.customers.clients.main.other.status`) || "Status"
			}
		>
			<Select
				value={status}
				onChange={(newStatus) => {
					setStatus(newStatus as typeof status);
				}}
				options={localizedOptions}
				error={!statusIsValid}
			/>
		</LabeledField>
	);
}, InternalController);

const StatusSelect = memo(StatusSelectBase);

export default StatusSelect;
