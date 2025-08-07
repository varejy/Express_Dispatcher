import React, { Dispatch, FC } from "react";
import { Column, Row, Tabs, theme } from "uikit";
import styled from "styled-components";
import tabs from "./constants";

const Root = styled(Column)`
	background: ${theme.colors.button_secondary};
`;
const Title = styled.h2`
	height: 28px;

	font-family: "Lato";
	font-style: normal;
	font-weight: 700;
	font-size: 20px;
	line-height: 28px;

	color: ${theme.colors.primary};
`;

const Header: FC<Header.Props> = ({ tab, title, onChangeTab }) => (
	<Root sizes="auto!*">
		<Row
			style={{ padding: "24px" }}
			align="center"
			justify="space-between"
			gaps="10px"
		>
			<Title>{title}</Title>
		</Row>
		<Tabs
			value={tab}
			options={tabs}
			variant="panels"
			onChange={(newTab) => onChangeTab(newTab.toString() as Header.Tab)}
		/>
	</Root>
);

declare namespace Header {
	type Tab = string;
	interface Props {
		tab: Tab;

		title: string;
		createdAt?: string;

		onChangeTab: Dispatch<Tab>;
	}
}

export default Header;
