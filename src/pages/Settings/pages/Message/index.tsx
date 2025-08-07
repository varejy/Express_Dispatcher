import React, { useMemo, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { Column, Option, Tabs } from "uikit";
import Settings, { SettingsTab } from "../../../../components/Settings";
import { CommunicationMethods } from "../../../../components/Settings/tabProps";
import Templates from "./Templates";
import Provider from "./Provider";
import BasicPageLayout from "../../../../components/BasicPageLayout";
import useActiveTab from "../../../../hooks/useActiveTab";

const MessageSettings = () => {
	const { t } = useTranslation();
	const methods = useRef<CommunicationMethods>();
	const [hasChanges, setHasChanges] = useState(false);

	const tabs = useMemo<Option<SettingsTab>[]>(
		() => [
			{
				key: "providerSms",
				label: t("settings.messages.providerSms.title"),
				value: {
					render() {
						return (
							<Provider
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
				key: "templatesSms",
				label: t("settings.messages.templatesSms.title"),
				value: {
					render() {
						return <Templates methods={() => ""} onHasChanges={() => ""} key={1} />;
					},
				},
			},
		],
		[t],
	);
	const { activeKey, activeTab, setActiveKey } = useActiveTab(tabs);

	return (
		<BasicPageLayout
			navigation={
				<Tabs
					value={activeKey}
					onChange={(newActive) => {
						setActiveKey(newActive);
					}}
					options={tabs}
					variant="vertical"
				/>
			}
			content={activeTab.value.render()}
		/>
	);
};

export default MessageSettings;

// <Column sizes="auto 1fr" maxedWidth maxedHeight>
// 			 <Header
// 				languageFilter={languageFilter}
// 				setLanguageFilter={setLanguageFilter}
// 				filterWithActive={filterWithActive}
// 				filter={filter}
// 				setFilter={setFilter}
// 				onDelete={() => setShowDeleteModal(selected)}
// 				onEdit={() => setModalStatus(selected[selected.length - 1])}
// 				notSelected={Boolean(selected.length)}
// 				setFilterWithActive={setActiveFilter}
// 				handleOpenModal={() => setModalStatus(true)}
// 			/>
// 			123
// 		</Column>
