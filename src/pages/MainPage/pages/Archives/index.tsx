import React, { useMemo } from "react";
import { Option, Tabs } from "uikit";
import { useTranslation } from "react-i18next";
import BasicPageLayout from "../../../../components/BasicPageLayout";
import useActiveTab from "../../../../hooks/useActiveTab";
import Orders from "./tabs/Orders";
import ChangeHistory from "./tabs/ChangeHistory";
import DriverShifts from "./tabs/DriverShifts";
import DriverStatus from "./tabs/DriverStatus";
import GPSLog from "./tabs/GPSLog";
import Messages from "./tabs/Messages";
import Ratings from "./tabs/Ratings";

interface Tab {
	render: () => React.ReactNode;
}

const Archives = () => {
	const { t } = useTranslation();

	const tabs = useMemo<Option<Tab>[]>(
		() => [
			{
				key: "orders",
				label: t("mainPage.archives.orders.title"),
				value: {
					render: () => <Orders />,
				},
			},
			{
				key: "driverStatus",
				label: t("mainPage.archives.driverStatus.title"),
				value: {
					render: () => <DriverStatus />,
				},
			},
			{
				key: "ratings",
				label: t("mainPage.archives.ratings.title"),
				value: {
					render: () => <Ratings />,
				},
			},
			{
				key: "gpsLog",
				label: t("mainPage.archives.gpsLog.title"),
				value: {
					render: () => <GPSLog />,
				},
			},
			{
				key: "messages",
				label: t("mainPage.archives.messages.title"),
				value: {
					render: () => <Messages />,
				},
			},
			{
				key: "driverShifts",
				label: t("mainPage.archives.driverShifts.title"),
				value: {
					render: () => <DriverShifts />,
				},
			},
			{
				key: "changeHistory",
				label: t("mainPage.archives.changeHistory.title"),
				value: {
					render: () => <ChangeHistory />,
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

export default Archives;
