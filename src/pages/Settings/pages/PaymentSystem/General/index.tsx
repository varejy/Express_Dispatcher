/* eslint-disable no-shadow */

import React, { FC } from "react";
import { useTranslation } from "react-i18next";
import paymentSystems, {
	paymentSystemMeta,
	PaymentSystemMeta,
	PaymentSystemState,
} from "../../../../../redux/reducers/settings/paymentSystems";
import { useTypedDispatch, useTypedSelector } from "../../../../../redux/store";
import { SettingsTabProps } from "../../../../../components/Settings/tabProps";
import useSnapshot from "../../../../../hooks/useSnapshot";
import SettingList from "../../../../../components/Settings/SettingList";

const General: FC<SettingsTabProps> = ({ methods, onHasChanges }) => {
	const { t } = useTranslation();
	const dispatch = useTypedDispatch();

	const [snapshot, setSnapshot] = useSnapshot({
		state: useTypedSelector((state) => state.settings.paymentSystems),
		methods,
		onHasChanges,
		onSave(snapshot) {
			dispatch(paymentSystems.actions.setAll(snapshot));
		},
		onResetDefaults() {
			dispatch(paymentSystems.actions.resetDefaults());
			return paymentSystems.getInitialState();
		},
	});

	return (
		<SettingList<never, never, PaymentSystemState, PaymentSystemMeta>
			state={snapshot}
			meta={paymentSystemMeta}
			name={(key) => t(`settings.paymentSystems.general.${key}`)}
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
