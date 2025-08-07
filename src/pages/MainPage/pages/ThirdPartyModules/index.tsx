import React, { useMemo } from "react";
import { Option, Tabs } from "uikit";
import { useTranslation } from "react-i18next";
import BasicPageLayout from "../../../../components/BasicPageLayout";
import General from "./tabs/General";
import useActiveTab from "../../../../hooks/useActiveTab";

interface Tab {
	render: () => React.ReactNode;
}

const ThirdPartyModules = () => {
	const { t } = useTranslation();

	const tabs = useMemo<Option<Tab>[]>(
		() => [
			{
				key: "general",
				label: t("mainPage.thirdPartyModules.general.title"),
				value: {
					render: () => <General />,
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

export default ThirdPartyModules;
