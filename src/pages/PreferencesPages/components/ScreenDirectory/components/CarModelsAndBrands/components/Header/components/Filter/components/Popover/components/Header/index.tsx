import React, { FC } from "react";
import { Row } from "uikit";
import CloseButton from "./components/CloseButton";
import Label from "./components/Label";

const Header: FC<Header.Props> = ({ onClose }) => (
	<Row align="center" justify="space-between">
		<Label>Фильтр</Label>
		<CloseButton onClick={onClose} />
	</Row>
);

declare namespace Header {
	export interface Props {
		onClose: () => void;
	}
}

export default Header;
