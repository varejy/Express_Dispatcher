import React, { useMemo } from "react";
import { Option, Tabs } from "uikit";
import { useTranslation } from "react-i18next";
import BasicPageLayout from "../../../../components/BasicPageLayout";
import useActiveTab from "../../../../hooks/useActiveTab";
import ClientsTab from "./tabs/Clients";
import CounterpartiesTab from "./tabs/Counterparties";
import AgentsTab from "./tabs/Agents";
import ClientGroupsTab from "./tabs/ClientGroups";
import CounterpartyGroupsTab from "./tabs/CounterpartyGroups";
import AgentGroupsTab from "./tabs/AgentGroups";

interface Tab {
	render: () => React.ReactNode;
}

const Clients = () => {
	const { t } = useTranslation();

	const tabs = useMemo<Option<Tab>[]>(
		() => [
			{
				key: "clients",
				label: t("mainPage.customers.clients.title"),
				value: {
					render: () => <ClientsTab />,
				},
			},
			{
				key: "counterparties",
				label: t("mainPage.customers.counterparties.title"),
				value: {
					render: () => <CounterpartiesTab />,
				},
			},
			{
				key: "agents",
				label: t("mainPage.customers.agents.title"),
				value: {
					render: () => <AgentsTab />,
				},
			},
			{
				key: "clientGroups",
				label: t("mainPage.customers.clientGroups.title"),
				value: {
					render: () => <ClientGroupsTab />,
				},
			},
			{
				key: "counterpartyGroups",
				label: t("mainPage.customers.counterpartyGroups.title"),
				value: {
					render: () => <CounterpartyGroupsTab />,
				},
			},
			{
				key: "agentGroups",
				label: t("mainPage.customers.agentGroups.title"),
				value: {
					render: () => <AgentGroupsTab />,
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

export default Clients;
