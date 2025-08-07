import React, { useMemo, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { Option, Tabs } from "uikit";
import { SettingsTab } from "../../../../components/Settings";
import { CommunicationMethods } from "../../../../components/Settings/tabProps";
import Orders from "./Orders";
import BasicPageLayout from "../../../../components/BasicPageLayout";
import useActiveTab from "../../../../hooks/useActiveTab";
import OrdersDistribution from "./OrdersDistribution";

const OrdersSettings = () => {
	const { t } = useTranslation();
	const methods = useRef<CommunicationMethods>();
	const [, setHasChanges] = useState(false);

	const tabs: Option<SettingsTab>[] = useMemo(
		() => [
			{
				key: "orders",
				label: t("settings.orders.title"),
				value: {
					render: () => (
						<Orders
							methods={(communicationMethods) => {
								methods.current = communicationMethods;
							}}
							onHasChanges={setHasChanges}
						/>
					),
				},
			},
			{
				key: "ordersDistribution",
				label: t("settings.ordersDistribution.title"),
				value: {
					render: () => (
						<OrdersDistribution
							methods={(communicationMethods) => {
								methods.current = communicationMethods;
							}}
							onHasChanges={setHasChanges}
						/>
					),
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

export default OrdersSettings;
