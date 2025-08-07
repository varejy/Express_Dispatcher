import React, { useMemo } from "react";
import { Option, Tabs } from "uikit";
import { useTranslation } from "react-i18next";
import BasicPageLayout from "../../../../../../components/BasicPageLayout";
import ChartByOrders from "./tabs/Orders";
import useActiveTab from "../../../../../../hooks/useActiveTab";

interface Tab {
	render: () => React.ReactNode;
}

const Charts = () => {
	const { t } = useTranslation();

	const tabs = useMemo<Option<Tab>[]>(
		() => [
			{
				key: "general",
				label: t("mainPage.reports.charts.byOrders.title"),
				value: {
					render: () => <ChartByOrders />,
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

export default Charts;
