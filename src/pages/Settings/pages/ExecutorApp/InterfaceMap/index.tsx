/* eslint-disable no-shadow */

import React, { FC } from "react";
import { useTranslation } from "react-i18next";
import executorAppMapSettings, {
	ExecutorAppInterfaceMapSelectTypes,
	ExecutorAppInterfaceMapMultiSelectTypes,
	executorAppInterfaceMapMeta,
	ExecutorAppInterfaceMapEntries,
} from "../../../../../redux/reducers/settings/executorApp/interface/map";
import { useTypedDispatch, useTypedSelector } from "../../../../../redux/store";
import { SettingsTabProps } from "../../../../../components/Settings/tabProps";
import useSnapshot from "../../../../../hooks/useSnapshot";
import SettingList from "../../../../../components/Settings/SettingList";

const InterfaceMapSettings: FC<SettingsTabProps> = ({
	methods,
	onHasChanges,
}) => {
	const { t } = useTranslation();
	const dispatch = useTypedDispatch();

	const [snapshot, setSnapshot] = useSnapshot({
		state: useTypedSelector(
			(state) => state.settings.executorAppInterfaceMap,
		),
		methods,
		onHasChanges,
		onSave(snapshot) {
			dispatch(executorAppMapSettings.actions.setAll(snapshot));
		},
		onResetDefaults() {
			dispatch(executorAppMapSettings.actions.resetDefaults());
			return executorAppMapSettings.getInitialState();
		},
	});

	return (
		<SettingList<
			ExecutorAppInterfaceMapSelectTypes,
			ExecutorAppInterfaceMapMultiSelectTypes,
			ExecutorAppInterfaceMapEntries<"value">,
			ExecutorAppInterfaceMapEntries<"meta">
		>
			state={snapshot}
			meta={executorAppInterfaceMapMeta}
			name={(key) => t(`settings.executorApp.interface_map.${key}`)}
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

export default InterfaceMapSettings;
