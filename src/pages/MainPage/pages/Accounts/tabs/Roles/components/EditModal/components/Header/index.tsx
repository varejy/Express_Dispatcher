import React, { Dispatch, memo, useMemo } from "react";
import { Column, Tabs } from "uikit";
import moment from "moment";
import Root from "./components/Root";
import Title from "./components/Title";
import { tabs, tabsForExecutor, tabsForUser } from "./constants";
import InformationContainer from "./components/InformationContainer";
import SubTitle from "./components/SubTitle";
import LockedBy from "./components/LockedBy";
import Role from "../../../../../../../../../../services/Role";

const Header = memo<Header.Props>(
	({
		tab,

		assignableFor,
		title,
		lockedBy,
		createdAt,

		onChangeTab,
	}) => {
		const tabOptions = useMemo(() => {
			if (assignableFor === "dispatcher") return tabsForUser;

			if (assignableFor === "executor") return tabsForExecutor;

			return tabs;
		}, [assignableFor]);

		return (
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
								Должность уже редактируется пользователем{" "}
								{lockedBy}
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
					options={tabOptions}
					variant="panels"
					onChange={(newTab) =>
						onChangeTab(newTab.toString() as Header.Tab)
					}
				/>
			</Root>
		);
	},
);

declare namespace Header {
	type Tab =
		| "main"
		| "user-select"
		| "executor-select"
		| "permission-select"
		| "history";

	interface Props {
		tab: Tab;

		assignableFor?: Role.AssignableTo;
		title: string;
		lockedBy?: string;
		createdAt?: string;

		onChangeTab: Dispatch<Tab>;
	}
}

export default Header;
