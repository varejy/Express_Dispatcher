/* eslint-disable no-shadow */

import React, { FC } from "react";
import { useTranslation } from "react-i18next";
import executorAppInterfaceGeneralSettings, {
	ExecutorAppInterfaceGeneralSelectTypes,
	ExecutorAppInterfaceGeneralMultiSelectTypes,
	executorAppInterfaceGeneralMeta,
	ExecutorAppInterfaceGeneralEntries,
	executorAppInterfaceGeneralGroups,
} from "../../../../../redux/reducers/settings/executorApp/interface/general";
import { useTypedDispatch, useTypedSelector } from "../../../../../redux/store";
import { SettingsTabProps } from "../../../../../components/Settings/tabProps";
import useSnapshot from "../../../../../hooks/useSnapshot";
import SettingList from "../../../../../components/Settings/SettingList";

const InterfaceGeneralSettings: FC<SettingsTabProps> = ({
	methods,
	onHasChanges,
}) => {
	const { t } = useTranslation();
	const dispatch = useTypedDispatch();

	const [snapshot, setSnapshot] = useSnapshot({
		state: useTypedSelector(
			(state) => state.settings.executorAppInterfaceGeneral,
		),
		methods,
		onHasChanges,
		onSave(snapshot) {
			dispatch(
				executorAppInterfaceGeneralSettings.actions.setAll(snapshot),
			);
		},
		onResetDefaults() {
			dispatch(
				executorAppInterfaceGeneralSettings.actions.resetDefaults(),
			);
			return executorAppInterfaceGeneralSettings.getInitialState();
		},
	});

	return (
		<SettingList<
			ExecutorAppInterfaceGeneralSelectTypes,
			ExecutorAppInterfaceGeneralMultiSelectTypes,
			ExecutorAppInterfaceGeneralEntries<"value">,
			ExecutorAppInterfaceGeneralEntries<"meta">
		>
			state={snapshot}
			meta={executorAppInterfaceGeneralMeta}
			groups={executorAppInterfaceGeneralGroups}
			name={(key) =>
				t(`settings.executorApp.interface_general.options.${key}`)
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

export default InterfaceGeneralSettings;
