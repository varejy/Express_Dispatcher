import React, { Dispatch, FC } from "react";
import Root from "./components/Root";
import Title from "./components/Title";

const Header: FC<Header.Props> = ({ title }) => (
	<Root sizes="auto!*">
		<Title style={{ margin: "15px" }}>{title}</Title>
	</Root>
);

declare namespace Header {
	interface Props {
		title: string;
		createdAt?: string;
	}
}

export default Header;
