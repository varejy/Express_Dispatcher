import React, { FC } from "react";
import { Row, theme, Column } from "uikit";
import styled from "styled-components";

const Root = styled(Column)`
	background: ${theme.colors.button_secondary};
`;
const Title = styled.div`
	height: 28px;

	font-family: "Lato";
	font-style: normal;
	font-weight: 700;
	font-size: 20px;
	line-height: 28px;

	color: ${theme.colors.primary};
`;

const Header: FC<Header.Props> = ({ title }) => (
	<Root sizes="auto!*">
		<Row style={{ padding: "12px 15px" }}>
			<Title>{title}</Title>
		</Row>
	</Root>
);

declare namespace Header {
	interface Props {
		title: string;
		createdAt?: string;
	}
}

export default Header;
