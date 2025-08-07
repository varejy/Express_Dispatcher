import React, { useMemo } from "react";
import { Option, Tabs } from "uikit";
import { useTranslation } from "react-i18next";
import BasicPageLayout from "../../../../components/BasicPageLayout";
import useActiveTab from "../../../../hooks/useActiveTab";
import Customers from "./tabs/Customers";
import Executors from "./tabs/Executors";
import Transport from "./tabs/Transport";

interface Tab {
	render: () => React.ReactNode;
}

const Blacklist = () => {
	const { t } = useTranslation();

	const tabs = useMemo<Option<Tab>[]>(
		() => [
			{
				key: "customers",
				label: t("mainPage.blacklist.customers.title"),
				value: {
					render: () => <Customers />,
				},
			},
			{
				key: "executors",
				label: t("mainPage.blacklist.executors.title"),
				value: {
					render: () => <Executors />,
				},
			},
			{
				key: "transport",
				label: t("mainPage.blacklist.transport.title"),
				value: {
					render: () => <Transport />,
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

export default Blacklist;
