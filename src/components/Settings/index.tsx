/* eslint-disable react/require-default-props */

import React, { FC, useCallback, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { Option, Flex, Tabs } from "uikit";
import { ConfirmationModal } from "../InputModals/ConfirmationModal";
import SettingsLayout from "./Layout";
import { CommunicationMethods } from "./tabProps";
import useSettingsSave from "../../hooks/useSettingsSave";
import useActiveTab from "../../hooks/useActiveTab";

export interface SettingsTab {
	render: () => React.ReactNode;
}

interface Props {
	tabs: Option<SettingsTab>[];
	methods: React.MutableRefObject<CommunicationMethods | undefined>;
	hasChanges: boolean;
	onSetHasChanges: (has: boolean) => void;
	header?: React.ReactNode;
}

const Settings: FC<Props> = ({
	tabs,
	methods,
	hasChanges,
	onSetHasChanges,
	header,
}) => {
	const { t } = useTranslation();
	const requestedTab = useRef<React.Key>();
	const [unsavedWarn, setUnsavedWarn] = useState(false);
	const saveSettings = useSettingsSave();

	const save = useCallback(() => {
		methods.current?.save();
		if (hasChanges) onSetHasChanges?.(false);
		saveSettings();
	}, [hasChanges, methods, onSetHasChanges, saveSettings]);

	const cancel = useCallback(() => {
		methods.current?.cancel();
		if (hasChanges) onSetHasChanges?.(false);
	}, [hasChanges, methods, onSetHasChanges]);

	const resetDefaults = useCallback(() => {
		methods.current?.resetDefaults();
		if (hasChanges) onSetHasChanges?.(false);
		saveSettings();
	}, [hasChanges, methods, onSetHasChanges, saveSettings]);

	const { activeKey, activeTab, setActiveKey } = useActiveTab(tabs);

	return (
		<>
			<SettingsLayout
				header={header}
				navigation={
					<Tabs
						value={activeKey}
						onChange={(newActive) => {
							if (hasChanges) {
								setUnsavedWarn(true);
								requestedTab.current = newActive;
								return;
							}

							setActiveKey(newActive);
						}}
						options={tabs}
						variant="vertical"
					/>
				}
				content={activeTab && activeTab.value.render()}
				hasChanges={!!hasChanges}
				onSave={save}
				onCancel={cancel}
				onResetDefault={resetDefaults}
			/>

			{unsavedWarn && (
				<ConfirmationModal
					dimmer
					content={
						<Flex
							style={{
								backgroundColor: "white",
								padding: "20px",
							}}
						>
							{t(`settings.you_have_unsaved_changes`)}
						</Flex>
					}
					onConfirm={() => {
						save();
						setUnsavedWarn(false);

						if (requestedTab.current) {
							setActiveKey(requestedTab.current);
							requestedTab.current = undefined;
						}
					}}
					onClose={() => {
						setUnsavedWarn(false);
					}}
				/>
			)}
		</>
	);
};

export default Settings;
