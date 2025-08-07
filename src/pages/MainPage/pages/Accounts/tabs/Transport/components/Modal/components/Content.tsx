import React, { useState } from "react";

import styled from "styled-components";
import { OrderTabs, theme } from "uikit";
import GeneralWidget from "./Widgets/GeneralWidget";
import { UseCreateFormReturn } from "../../../../../../../../../hooks/useCreateForm";
import { TransportSchema } from "..";
import OptionsWidget from "./Widgets/OptionsWidget";
import FilesWidget from "./Widgets/FilesWidget";
import ExecutorsWidget from "./Widgets/ExecutorsWidget";
import AdditionalDataWidget from "./Widgets/AdditionalDataWidget";
import EventsWidget from "./Widgets/HistoryTab";

interface RootProps {
	activeScroll: boolean;
}

const Root = styled.div<RootProps>`
	display: flex;
	flex-direction: column;
	background: #ffffff;
	width: 100%;
	z-index: 0;
	/* ${(props) => (props.activeScroll ? "height: inherit;" : "")} */

	.header {
		width: 100%;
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
		case "files":
			return <FilesWidget {...props} />;
		case "executors":
			return <ExecutorsWidget {...props} />;
		case "personInfo":
			return <AdditionalDataWidget {...props} />;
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
	form: UseCreateFormReturn<TransportSchema>;
	validation: any;
}

export default function Content({ form, validation }: Props) {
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
			label: "Доп. данные",
			type: "order",
			id: "personInfo",
			number: 0,
			color: "gray",
			form,
		},
		{
			label: "Исполнители",
			type: "order",
			id: "executors",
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
			label: "События",
			type: "order",
			id: "events",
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
