import React, { Dispatch, FC, memo } from "react";
import { Tabs } from "uikit";
import moment from "moment";
import Root from "./components/Root";
import Title from "./components/Title";
import { tabs } from "./constants";
import InformationContainer from "./components/InformationContainer";
import SubTitle from "./components/SubTitle";

const Header: FC<Header.Props> = memo(
	({
		tab,
		headerTitle,
		createdAt,

		onChangeTab,
	}) => (
		<Root sizes="auto!*">
			<InformationContainer
				align="center"
				justify="space-between"
				gaps="10px"
			>
				<Title style={{ marginBottom: 10 }}>{headerTitle}</Title>
				{/* <SubTitle>
					{createdAt
						? `Дата регистрации: ${moment(createdAt).format(
								"DD.MM.YYYY",
						  )}`
						: ""}
				</SubTitle> */}
			</InformationContainer>
			{/* <Tabs
				value={tab}
				options={tabs}
				variant="panels"
				onChange={(newTab) =>
					onChangeTab(newTab.toString() as Header.Tab)
				}
			/> */}
		</Root>
	),
);

declare namespace Header {
	type Tab = "main";

	interface Props {
		tab: Tab;
		headerTitle: string;

		createdAt?: string;

		onChangeTab: Dispatch<Tab>;
	}
}

export default Header;
