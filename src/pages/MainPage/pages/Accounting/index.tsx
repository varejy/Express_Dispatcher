import React, { useMemo } from "react";
import { Option, Tabs } from "uikit";
import { useTranslation } from "react-i18next";
import BasicPageLayout from "../../../../components/BasicPageLayout";
import useActiveTab from "../../../../hooks/useActiveTab";
import Agents from "./tabs/Agents";
import BankAccounts from "./tabs/BankAccounts";
import CustomerBonuses from "./tabs/CustomerBonuses";
import ExecutorBonuses from "./tabs/ExecutorBonuses";
import Executors from "./tabs/Executors";
import LoyaltyProgram from "./tabs/LoyaltyProgram";

interface Tab {
	render: () => React.ReactNode;
}

const Accounting = () => {
	const { t } = useTranslation();

	const tabs = useMemo<Option<Tab>[]>(
		() => [
			{
				key: "executors",
				label: t("mainPage.accounting.executors.title"),
				value: {
					render: () => <Executors />,
				},
			},
			{
				key: "executorBonuses",
				label: t("mainPage.accounting.executorBonuses.title"),
				value: {
					render: () => <ExecutorBonuses />,
				},
			},
			{
				key: "customerBonuses",
				label: t("mainPage.accounting.customerBonuses.title"),
				value: {
					render: () => <CustomerBonuses />,
				},
			},
			{
				key: "bankAccounts",
				label: t("mainPage.accounting.bankAccounts.title"),
				value: {
					render: () => <BankAccounts />,
				},
			},
			{
				key: "agents",
				label: t("mainPage.accounting.agents.title"),
				value: {
					render: () => <Agents />,
				},
			},
			{
				key: "loyaltyProgram",
				label: t("mainPage.accounting.loyaltyProgram.title"),
				value: {
					render: () => <LoyaltyProgram />,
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

export default Accounting;
