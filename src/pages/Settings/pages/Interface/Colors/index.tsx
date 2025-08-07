/* eslint-disable no-shadow */

import React, { FC } from "react";
import { useTranslation } from "react-i18next";
import { useTypedDispatch, useTypedSelector } from "../../../../../redux/store";
import { SettingsTabProps } from "../../../../../components/Settings/tabProps";
import useSnapshot from "../../../../../hooks/useSnapshot";
import SettingList from "../../../../../components/Settings/SettingList";
import colors, {
	colorGroups,
	colorMeta,
	ColorMeta,
	ColorState,
} from "../../../../../redux/reducers/settings/colors";

const ColorSettings: FC<SettingsTabProps> = ({ methods, onHasChanges }) => {
	const { t } = useTranslation();
	const dispatch = useTypedDispatch();

	const [snapshot, setSnapshot] = useSnapshot({
		state: useTypedSelector((state) => state.settings.colors),
		methods,
		onHasChanges,
		onSave(snapshot) {
			dispatch(colors.actions.setAll(snapshot));
		},
		onResetDefaults() {
			dispatch(colors.actions.resetDefaults());
			return colors.getInitialState();
		},
	});

	return (
		<SettingList<never, never, ColorState, ColorMeta>
			state={snapshot}
			meta={colorMeta}
			groups={colorGroups}
			name={(key) => t(`settings.interface.colors.options.${key}`)}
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

export default ColorSettings;
