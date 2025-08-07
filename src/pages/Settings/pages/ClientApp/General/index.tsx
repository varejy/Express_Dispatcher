/* eslint-disable no-shadow */

import React, { FC } from "react";
import { useTranslation } from "react-i18next";
import clientApp, {
	clientAppMeta,
	ClientAppMeta,
	ClientAppState,
} from "../../../../../redux/reducers/settings/clientApp";
import { useTypedDispatch, useTypedSelector } from "../../../../../redux/store";
import { SettingsTabProps } from "../../../../../components/Settings/tabProps";
import useSnapshot from "../../../../../hooks/useSnapshot";
import SettingList from "../../../../../components/Settings/SettingList";

const General: FC<SettingsTabProps> = ({ methods, onHasChanges }) => {
	const { t } = useTranslation();
	const dispatch = useTypedDispatch();

	const [snapshot, setSnapshot] = useSnapshot({
		state: useTypedSelector((state) => state.settings.clientApp),
		methods,
		onHasChanges,
		onSave(snapshot) {
			dispatch(clientApp.actions.setAll(snapshot));
		},
		onResetDefaults() {
			dispatch(clientApp.actions.resetDefaults());
			return clientApp.getInitialState();
		},
	});

	return (
		<SettingList<never, never, ClientAppState, ClientAppMeta>
			state={snapshot}
			meta={clientAppMeta}
			name={(key) => t(`settings.clientApp.general.${key}`)}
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

export default General;
