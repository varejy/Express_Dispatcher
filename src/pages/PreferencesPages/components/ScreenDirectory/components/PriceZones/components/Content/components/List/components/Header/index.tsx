import React, { FC } from "react";
import { Row } from "uikit";
import Root from "./components/Root";
import Title from "./components/Title";

const Header: FC<Header.Props> = () => (
	<Root>
		<Row gaps="10px" align="center" justify="space-between">
			<Title>Список ценовых зон</Title>
		</Row>
	</Root>
);

declare namespace Header {
	interface Props {}
}

export default Header;
