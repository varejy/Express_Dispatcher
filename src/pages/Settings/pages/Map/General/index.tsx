/* eslint-disable no-shadow */

import React, { FC } from "react";
import { useTranslation } from "react-i18next";
import mapSettings, {
	MapSettingEntries,
	mapSettingsMeta,
	MapSettingsMultiSelectTypes,
	MapSettingsSelectTypes,
} from "../../../../../redux/reducers/settings/map";
import { useTypedDispatch, useTypedSelector } from "../../../../../redux/store";
import { SettingsTabProps } from "../../../../../components/Settings/tabProps";
import useSnapshot from "../../../../../hooks/useSnapshot";
import SettingList from "../../../../../components/Settings/SettingList";

const GeneralSettings: FC<SettingsTabProps> = ({ methods, onHasChanges }) => {
	const { t } = useTranslation();
	const dispatch = useTypedDispatch();

	const [snapshot, setSnapshot] = useSnapshot({
		state: useTypedSelector((state) => state.settings.map),
		methods,
		onHasChanges,
		onSave(snapshot) {
			dispatch(mapSettings.actions.setAll(snapshot));
		},
		onResetDefaults() {
			dispatch(mapSettings.actions.resetDefaults());
			return mapSettings.getInitialState();
		},
	});

	return (
		<SettingList<
			MapSettingsSelectTypes,
			MapSettingsMultiSelectTypes,
			MapSettingEntries<"value">,
			MapSettingEntries<"meta">
		>
			state={snapshot}
			meta={mapSettingsMeta}
			name={(key) => t(`settings.map.general.${key}`)}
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
