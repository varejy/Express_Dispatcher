import React, { useState } from "react";

import styled from "styled-components";
import { OrderTabs, theme } from "uikit";
import GeneralWidget from "./Widgets/GeneralWidget";
import { UseCreateFormReturn } from "../../../../../../../../../hooks/useCreateForm";
import { ExecutorSchema } from "..";
import OptionsWidget from "./Widgets/OptionsWidget";
import TransportsWidget from "./Widgets/TransportWidget";
import FilesWidget from "./Widgets/FilesWidget";
import PersonalInfoWidget from "./Widgets/PersonalInfoWidget";
import EventsWidget from "./Widgets/HistoryTab";
import Role from "../../../../../../../../../services/Role";

interface RootProps {
	activeScroll: boolean;
}

const Root = styled.div<RootProps>`
	display: flex;
	flex-direction: column;
	width: 100%;
	background: #ffffff;
	z-index: 0;
	/* ${(props) => (props.activeScroll ? "height: inherit;" : "")} */

	.header {
		/* height: 40px; */
		width: 100%;
		z-index: 99;
		background-color: ${theme.colors.button_secondary};
	}
`;
const StyledWidgetWrapper = styled.div`
	overflow: hidden;
	overflow-y: auto;
	height: 100%;
	z-index: 0;
`;

const routeWidgetByType = (props) => {
	switch (props.id) {
		case "general":
			return <GeneralWidget {...props} />;
		case "options":
			return <OptionsWidget {...props} />;
		case "transport":
			return <TransportsWidget {...props} />;
		case "files":
			return <FilesWidget {...props} />;
		case "personInfo":
			return <PersonalInfoWidget {...props} />;
		case "events":
			return <EventsWidget {...props} />;
		default:
			return <></>;
	}
};

function WidgetRouter(props) {
	return (
		<StyledWidgetWrapper>{routeWidgetByType(props)}</StyledWidgetWrapper>
	);
}

interface Props {
	form: UseCreateFormReturn<ExecutorSchema>;
	validation: any;
	roles: Role.Model[];
}

export default function Content({ form, validation, roles }: Props) {
	const [activeTabIndex, setActiveTabIndex] = useState(0);
	// eslint-disable-next-line @typescript-eslint/no-unused-vars
	const [tabs, setTabs] = useState([
		{
			label: "Основная",
			type: "order",
			number: 0,
			id: "general",
			disabledIcon: true,
			color: "gray",
			form,
			roles,
		},
		{
			label: "Опции",
			type: "order",
			id: "options",
			disabledIcon: true,
			number: 0,
			color: "gray",
			form,
		},
		{
			label: "Персональные данные",
			type: "order",
			id: "personInfo",
			number: 0,
			color: "gray",
			form,
		},
		{
			label: "Транспорт",
			type: "order",
			id: "transport",
			number: 0,
			color: "gray",
			form,
		},
		{
			label: "Файлы",
			type: "order",
			id: "files",
			number: 0,
			color: "gray",
			form,
		},
		{
			label: "Отзывы",
			type: "order",
			id: "rate",
			number: 0,
			color: "gray",
			form,
		},
		{
			label: "Заказы",
			type: "order",
			id: "ordersHistory",
			number: 0,
			color: "gray",
			form,
		},
		{
			label: "Транзакции",
			type: "order",
			id: "transactionsHistory",
			number: 0,
			color: "gray",
			form,
		},
		{
			label: "События",
			type: "order",
			id: "events",
			number: 0,
			color: "gray",
			form,
		},
		{
			label: "Клиенты",
			type: "order",
			id: "clients",
			number: 0,
			color: "gray",
			form,
		},
	]);
	return (
		<Root activeScroll={activeTabIndex === 1}>
			<div className="header">
				<OrderTabs.Tabs
					numberIcon={false}
					dragIcon={false}
					activeTab={activeTabIndex}
					slidersData={tabs}
					disabledIcon={true}
					onTabChange={(index) => setActiveTabIndex(index)}
				/>
			</div>
			<WidgetRouter {...{ ...tabs[activeTabIndex], validation }} />
		</Root>
	);
}
