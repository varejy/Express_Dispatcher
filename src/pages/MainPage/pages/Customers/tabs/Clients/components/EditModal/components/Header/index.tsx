import React, { Dispatch, FC } from "react";
import { Tabs } from "uikit";
import moment from "moment";
import Root from "./components/Root";
import Title from "./components/Title";
import { tabs } from "./constants";
import InformationContainer from "./components/InformationContainer";
import SubTitle from "./components/SubTitle";
import EditModal from "../..";

const Header: FC<Header.Props> = ({
	tab,

	title,
	createdAt,

	onChangeTab,
}) => (
	<Root sizes="auto!*">
		<InformationContainer
			align="center"
			justify="space-between"
			gaps="10px"
		>
			<Title>{title}</Title>
			<SubTitle>
				{createdAt
					? `Дата регистрации: ${moment(createdAt).format(
							"DD.MM.YYYY",
					  )}`
					: ""}
			</SubTitle>
		</InformationContainer>
		<Tabs
			value={tab}
			options={tabs}
			variant="panels"
			onChange={(newTab) =>
				onChangeTab(newTab.toString() as EditModal.Tab)
			}
		/>
	</Root>
);

declare namespace Header {
	interface Props {
		tab: EditModal.Tab;

		title: string;
		createdAt?: string;

		onChangeTab: Dispatch<EditModal.Tab>;
	}
}

export default Header;
