import React, { useMemo } from "react";
import { Option, Tabs } from "uikit";
import { useTranslation } from "react-i18next";
import BasicPageLayout from "../../../../components/BasicPageLayout";
import useActiveTab from "../../../../hooks/useActiveTab";
import CustomerPenalties from "./tabs/CustomerPenalties";
import CustomerTariffPlans from "./tabs/CustomerTariffPlans";
import ExecutorPenalties from "./tabs/ExecutorPenalties";
import ExecutorTariffPlans from "./tabs/ExecutorTariffPlans";
import UserPenalties from "./tabs/UserPenalties";
import UserTariffPlans from "./tabs/UserTariffPlans";

interface Tab {
	render: () => React.ReactNode;
}

const Finances = () => {
	const { t } = useTranslation();

	const tabs = useMemo<Option<Tab>[]>(
		() => [
			{
				key: "executorTariffPlans",
				label: t("mainPage.finances.executorTariffPlans.title"),
				value: {
					render: () => <ExecutorTariffPlans />,
				},
			},
			{
				key: "customerTariffPlans",
				label: t("mainPage.finances.customerTariffPlans.title"),
				value: {
					render: () => <CustomerTariffPlans />,
				},
			},
			{
				key: "userTariffPlans",
				label: t("mainPage.finances.userTariffPlans.title"),
				value: {
					render: () => <UserTariffPlans />,
				},
			},
			{
				key: "executorPenalties",
				label: t("mainPage.finances.executorPenalties.title"),
				value: {
					render: () => <ExecutorPenalties />,
				},
			},
			{
				key: "customerPenalties",
				label: t("mainPage.finances.customerPenalties.title"),
				value: {
					render: () => <CustomerPenalties />,
				},
			},
			{
				key: "userPenalties",
				label: t("mainPage.finances.userPenalties.title"),
				value: {
					render: () => <UserPenalties />,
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

export default Finances;
