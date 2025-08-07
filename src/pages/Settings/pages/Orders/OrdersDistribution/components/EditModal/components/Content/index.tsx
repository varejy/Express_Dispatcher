import React from "react";
import { Column } from "uikit";
import styled from "styled-components";
import MainTab from "./components/MainTab";
import Language from "../../../../../../../../../services/Language";
import DistributionTab from "./components/DistributionTab";

const TabsWrapper = styled(Column)`
	overflow: hidden;
`;

const Content = ({ tab, language }: Content.PropsBase) => {
	const ActualTab = ({ currentTab }: { currentTab: Content.TabType }) => {
		switch (currentTab) {
			case "main":
				return (
					<MainTab
						visible={true}
						language={language}
						onChange={() => {}}
					/>
				);
			case "distributionTab":
				return <DistributionTab />;
			default:
				return <></>;
		}
	};

	return (
		<TabsWrapper>
			<ActualTab currentTab={tab} />
		</TabsWrapper>
	);
};

declare namespace Content {
	type TabType = "main" | "distributionTab";

	interface PropsBase {
		value?: [];
		tab: TabType;
		language: Language;
		onChange: () => void;
	}
}

export default Content;
