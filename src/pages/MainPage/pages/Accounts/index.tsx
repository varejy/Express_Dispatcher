import React, { useMemo } from "react";
import { Option, Tabs } from "uikit";
import { useTranslation } from "react-i18next";
import BasicPageLayout from "../../../../components/BasicPageLayout";
import Car from "./tabs/Car";
import Transport from "./tabs/Transport";
import Users from "./tabs/Users";
import Roles from "./tabs/Roles";
import CarParks from "./tabs/CarParks";
import useActiveTab from "../../../../hooks/useActiveTab";
import WorkShifts from "./tabs/WorkShifts";

interface Tab {
	render: () => React.ReactNode;
}

const Accounts = () => {
	const { t } = useTranslation();

	const tabs = useMemo<Option<Tab>[]>(
		() => [
			{
				key: "executors",
				label: t("mainPage.accounts.executors.title"),
				value: {
					render: () => <Car />,
				},
			},
			{
				key: "transport",
				label: t("mainPage.accounts.transport.title"),
				value: {
					render: () => <Transport />,
				},
			},
			{
				key: "users",
				label: t("mainPage.accounts.users.title"),
				value: {
					render: () => <Users />,
				},
			},
			{
				key: "roles",
				label: t("mainPage.accounts.roles.title"),
				value: {
					render: () => <Roles />,
				},
			},
			{
				key: "carParks",
				label: t("mainPage.accounts.carParks.title"),
				value: {
					render: () => <CarParks />,
				},
			},
			{
				key: "schedules",
				label: t("mainPage.accounts.schedules.title"),
				value: {
					render: () => <WorkShifts />,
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

export default Accounts;
