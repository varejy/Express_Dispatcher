import React, { memo } from "react";

import { Row, Button } from "uikit";
import Root from "./components/Root";

const Footer = memo<Footer.Props>(({ onCancel, onSave }) => (
	<Root align="center" justify="right">
		<Row gaps="16px">
			<Button.Button
				variant="secondary"
				text="Отменить"
				onClick={onCancel}
			/>
			<Button.Button text="Сохранить" onClick={onSave} />
		</Row>
	</Root>
));

declare namespace Footer {
	interface Props {
		onCancel: () => void;
		onSave: () => void;
	}
}

export default Footer;
