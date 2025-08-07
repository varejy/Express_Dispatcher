import React, { FC } from "react";
import { Icon, Row, theme } from "uikit";
import { noop } from "lodash";
import Button from "./components/Button";

const Controls: FC<Controls.Props> = ({
	disabled,

	onDownload,
	onDelete,
	onClose,
}) => (
	<Row align="center" gaps="10px*">
		<Button onClick={onDownload}>
			<Icon id="save" size={22} colors={[theme.colors.secondary]}></Icon>
		</Button>
		<Button disabled={disabled} onClick={disabled ? noop : onDelete}>
			<Icon id="trash" size={22} colors={[theme.colors.secondary]}></Icon>
		</Button>
		<Button onClick={onClose}>
			<Icon
				id="close"
				size={16.5}
				colors={[theme.colors.secondary]}
			></Icon>
		</Button>
	</Row>
);

declare namespace Controls {
	interface Props {
		disabled: boolean;

		onDownload: () => void;
		onDelete: () => void;
		onClose: () => void;
	}
}

export default Controls;
