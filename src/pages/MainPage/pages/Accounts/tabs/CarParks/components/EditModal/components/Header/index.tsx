import React, { Dispatch, memo } from "react";
import { Column, Tabs } from "uikit";
import moment from "moment";
import Root from "./components/Root";
import Title from "./components/Title";
import { tabs } from "./constants";
import InformationContainer from "./components/InformationContainer";
import SubTitle from "./components/SubTitle";
import LockedBy from "./components/LockedBy";

const Header = memo<Header.Props>(
	({
		tab,

		title,
		lockedBy,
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
				<Column align="end" gaps="15px">
					{lockedBy ? (
						<LockedBy>
							Автопарк уже редактируется пользователем {lockedBy}
						</LockedBy>
					) : (
						<></>
					)}
					{createdAt ? (
						<SubTitle>
							{`Дата создания: ${moment(createdAt).format(
								"DD.MM.YYYY",
							)}`}
						</SubTitle>
					) : (
						<></>
					)}
				</Column>
			</InformationContainer>
			<Tabs
				value={tab}
				options={tabs}
				variant="panels"
				onChange={(newTab) =>
					onChangeTab(newTab.toString() as Header.Tab)
				}
			/>
		</Root>
	),
);

declare namespace Header {
	type Tab =
		| "main"
		| "user-select"
		| "executor-select"
		| "car-select"
		| "history";

	interface Props {
		tab: Tab;

		title: string;
		lockedBy?: string;
		createdAt?: string;

		onChangeTab: Dispatch<Tab>;
	}
}

export default Header;
