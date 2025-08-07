/* eslint-disable no-shadow */

import React, { FC } from "react";
import { useTranslation } from "react-i18next";
import executorAppSettings, {
	ExecutorAppGeneralSelectTypes,
	ExecutorAppGeneralMultiSelectTypes,
	executorAppGeneralMeta,
	ExecutorAppGeneralEntries,
} from "../../../../../redux/reducers/settings/executorApp/general";
import { useTypedDispatch, useTypedSelector } from "../../../../../redux/store";
import { SettingsTabProps } from "../../../../../components/Settings/tabProps";
import useSnapshot from "../../../../../hooks/useSnapshot";
import SettingList from "../../../../../components/Settings/SettingList";

const GeneralSettings: FC<SettingsTabProps> = ({ methods, onHasChanges }) => {
	const { t } = useTranslation();
	const dispatch = useTypedDispatch();

	const [snapshot, setSnapshot] = useSnapshot({
		state: useTypedSelector((state) => state.settings.executorAppGeneral),
		methods,
		onHasChanges,
		onSave(snapshot) {
			dispatch(executorAppSettings.actions.setAll(snapshot));
		},
		onResetDefaults() {
			dispatch(executorAppSettings.actions.resetDefaults());
			return executorAppSettings.getInitialState();
		},
	});

	return (
		<SettingList<
			ExecutorAppGeneralSelectTypes,
			ExecutorAppGeneralMultiSelectTypes,
			ExecutorAppGeneralEntries<"value">,
			ExecutorAppGeneralEntries<"meta">
		>
			state={snapshot}
			meta={executorAppGeneralMeta}
			name={(key) => t(`settings.executorApp.general.${key}`)}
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

export default GeneralSettings;
