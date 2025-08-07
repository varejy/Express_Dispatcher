import React, { Dispatch, FC } from "react";
import { Tabs } from "uikit";
import Root from "./components/Root";
import Title from "./components/Title";
import InformationContainer from "./components/InformationContainer";
import tabs from "./constants";

const Header: FC<Header.Props> = ({ tab, title, onChangeTab }) => (
	<Root sizes="auto!*">
		<InformationContainer>
			<Title style={{ marginBottom: 10 }}>{title}</Title>
		</InformationContainer>
		<Tabs
			value={tab}
			options={tabs}
			variant="panels"
			onChange={(newTab) => onChangeTab(newTab.toString() as Header.Tab)}
		/>
	</Root>
);

declare namespace Header {
	type Tab = "main" | "distributionTab";

	interface Props {
		tab: Tab;

		title: string;
		createdAt?: string;

		onChangeTab: Dispatch<Tab>;
	}
}

export default Header;
