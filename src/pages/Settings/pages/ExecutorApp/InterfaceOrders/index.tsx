/* eslint-disable no-shadow */

import React, { FC } from "react";
import { useTranslation } from "react-i18next";
import executorAppInterfaceSettings, {
	ExecutorAppInterfaceOrdersSelectTypes,
	ExecutorAppInterfaceOrdersMultiSelectTypes,
	executorAppInterfaceOrdersMeta,
	ExecutorAppInterfaceOrdersEntries,
	executorAppInterfaceOrdersGroups,
} from "../../../../../redux/reducers/settings/executorApp/interface/orders";
import { useTypedDispatch, useTypedSelector } from "../../../../../redux/store";
import { SettingsTabProps } from "../../../../../components/Settings/tabProps";
import useSnapshot from "../../../../../hooks/useSnapshot";
import SettingList from "../../../../../components/Settings/SettingList";

const InterfaceOrdersSettings: FC<SettingsTabProps> = ({
	methods,
	onHasChanges,
}) => {
	const { t } = useTranslation();
	const dispatch = useTypedDispatch();

	const [snapshot, setSnapshot] = useSnapshot({
		state: useTypedSelector(
			(state) => state.settings.executorAppInterfaceOrders,
		),
		methods,
		onHasChanges,
		onSave(snapshot) {
			dispatch(executorAppInterfaceSettings.actions.setAll(snapshot));
		},
		onResetDefaults() {
			dispatch(executorAppInterfaceSettings.actions.resetDefaults());
			return executorAppInterfaceSettings.getInitialState();
		},
	});

	return (
		<SettingList<
			ExecutorAppInterfaceOrdersSelectTypes,
			ExecutorAppInterfaceOrdersMultiSelectTypes,
			ExecutorAppInterfaceOrdersEntries<"value">,
			ExecutorAppInterfaceOrdersEntries<"meta">
		>
			state={snapshot}
			meta={executorAppInterfaceOrdersMeta}
			groups={executorAppInterfaceOrdersGroups}
			name={(key) =>
				t(
					`settings.executorApp.interface_orders.options.${key.replace(
						/In.*$/,
						"",
					)}`,
				)
			}
			onChange={(newValue, key) => {
				setSnapshot((prev) =>
					prev[key] === newValue
						? prev
						: { ...prev, [key]: newValue },
				);
			}}
		/>
	);
};

export default InterfaceOrdersSettings;
