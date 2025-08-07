import React, { FC } from "react";
import Root from "./components/Root";

const Header: FC<Header.Props> = ({ label }) => <Root>{label}</Root>;

declare namespace Header {
	interface Props {
		label: string;
	}
}

export default Header;
