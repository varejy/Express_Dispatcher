import React, { useMemo, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { Option } from "uikit";
import Settings, { SettingsTab } from "../../../../components/Settings";
import { CommunicationMethods } from "../../../../components/Settings/tabProps";
import ColorSettings from "./Colors";
import AppearanceSettings from "./Fonts";
import KeybindSettings from "./Keybinds";

const InterfaceSettings = () => {
	const { t } = useTranslation();
	const methods = useRef<CommunicationMethods>();
	const [hasChanges, setHasChanges] = useState(false);

	const tabs = useMemo<Option<SettingsTab>[]>(
		() => [
			{
				key: "colors",
				label: t("settings.interface.colors.title"),
				value: {
					render() {
						return (
							<ColorSettings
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
				key: "font",
				label: t("settings.interface.fonts.title"),
				value: {
					render() {
						return (
							<AppearanceSettings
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
				key: "keybinds",
				label: t("settings.interface.keybinds.title"),
				value: {
					render() {
						return (
							<KeybindSettings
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
		/>
	);
};

export default InterfaceSettings;
