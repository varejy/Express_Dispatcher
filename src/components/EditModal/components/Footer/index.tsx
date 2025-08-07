import React, { PropsWithChildren, memo } from "react";
import { Button, Row } from "uikit";
import Root from "./components/Root";

const Footer = memo<Footer.Props>(({ children, canSave, onCancel, onSave }) => (
	<Root
		gaps="24px"
		align="center"
		justify={children ? "space-between" : "right"}
	>
		{children ? <div style={{ width: "100%" }}>{children}</div> : <></>}
		<Row gaps="16px">
			<Button.Button
				style={{ padding: "9px 25px", height: "36px" }}
				variant="secondary"
				text="Отменить"
				onClick={onCancel}
			/>
			<Button.Button
				style={{ padding: "9px 25px", height: "36px" }}
				disabled={!canSave}
				text="Сохранить"
				onClick={onSave}
			/>
		</Row>
	</Root>
));

declare namespace Footer {
	interface Props extends PropsWithChildren {
		canSave: boolean;
		onCancel: () => void;
		onSave: () => void;
	}
}

export default Footer;
