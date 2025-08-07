import React from "react";
import { Column } from "uikit";
import styled from "styled-components";
import MainTab from "./components/MainTab";
import Language from "../../../../../../../../../services/Language";
import PreOrdersTab from "./components/PreOrdersTab";
import SendToProgressTab from "./components/SendToProgessTab";

const TabsWrapper = styled(Column)`
	overflow: hidden;
`;

const Content = ({ tab, language }: ContentTypes.PropsBase) => {
	const getActualTab = (currentTab: ContentTypes.TabType) => {
		switch (currentTab) {
			case "main":
				return (
					<MainTab
						visible={true}
						language={language}
						onChange={() => {}}
					/>
				);
			case "preOrdersTab":
				return (
					<PreOrdersTab
						visible={true}
						language={language}
						onChange={() => {}}
					/>
				);
			case "sendToProgressTab":
				return (
					<SendToProgressTab
						visible={true}
						language={language}
						onChange={() => {}}
					/>
				);
			default:
				return <></>;
		}
	};

	return <TabsWrapper>{getActualTab(tab)}</TabsWrapper>;
};

declare namespace ContentTypes {
	type TabType = string;

	interface PropsBase {
		value?: [];
		tab: TabType;
		language: Language;
		onChange: () => void;
	}
}

export default Content;
