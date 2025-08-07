import React, { FC } from "react";

import { Row, Button } from "uikit";
import Root from "./components/Root";

const Footer: FC<Footer.Props> = ({ onCancel, onSave }) => (
	<Root align="center" justify="right">
		<Row gaps="16px">
			<Button.Button
				style={{ padding: "9px 25px", height: "36px" }}
				variant="secondary"
				text="Отменить"
				onClick={onCancel}
			/>
			<Button.Button
				style={{ padding: "9px 25px", height: "36px" }}
				text="Сохранить"
				onClick={onSave}
			/>
		</Row>
	</Root>
);

declare namespace Footer {
	interface Props {
		onCancel: () => void;
		onSave: () => void;
	}
}

export default Footer;
