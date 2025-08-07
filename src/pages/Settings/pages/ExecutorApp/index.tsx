import React, { useMemo, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { Option, Select } from "uikit";
import Settings, { SettingsTab } from "../../../../components/Settings";
import { CommunicationMethods } from "../../../../components/Settings/tabProps";
import GeneralSettings from "./General";
import InterfaceOrdersSettings from "./InterfaceOrders";
import InterfaceMapSettings from "./InterfaceMap";
import InterfaceGeneralSettings from "./InterfaceGeneral";

const ExecutorAppSettings = () => {
	const { t } = useTranslation();
	const methods = useRef<CommunicationMethods>();
	const [hasChanges, setHasChanges] = useState(false);

	const tabs = useMemo<Option<SettingsTab>[]>(
		() => [
			{
				key: "general",
				label: t("settings.executorApp.general.title"),
				value: {
					render() {
						return (
							<GeneralSettings
								methods={(communicationMethods) => {
									methods.current = communicationMethods;
								}}
								onHasChanges={setHasChanges}
							/>
						);
					},
				},
			},
			{
				key: "interface-general",
				label: t("settings.executorApp.interface_general.title"),
				value: {
					render() {
						return (
							<InterfaceGeneralSettings
								methods={(communicationMethods) => {
									methods.current = communicationMethods;
								}}
								onHasChanges={setHasChanges}
							/>
						);
					},
				},
			},
			{
				key: "interface-orders",
				label: t("settings.executorApp.interface_orders.title"),
				value: {
					render() {
						return (
							<InterfaceOrdersSettings
								methods={(communicationMethods) => {
									methods.current = communicationMethods;
								}}
								onHasChanges={setHasChanges}
							/>
						);
					},
				},
			},
			{
				key: "interface-map",
				label: t("settings.executorApp.interface_map.title"),
				value: {
					render() {
						return (
							<InterfaceMapSettings
								methods={(communicationMethods) => {
									methods.current = communicationMethods;
								}}
								onHasChanges={setHasChanges}
							/>
						);
					},
				},
			},
		],
		[t],
	);

	return (
		<Settings
			tabs={tabs}
			methods={methods}
			hasChanges={hasChanges}
			onSetHasChanges={setHasChanges}
			header={
				<>
					Some select:
					<Select />
				</>
			}
		/>
	);
};

export default ExecutorAppSettings;
