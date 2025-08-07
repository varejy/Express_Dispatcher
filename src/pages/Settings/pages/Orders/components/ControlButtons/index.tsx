import React, { FC } from "react";
import { Icon, Row } from "uikit";
import Button from "../Button";

const ControlButtons: FC<ControlButtons.Props> = ({
	onAdd,
	onEdit,
	onDelete,
	onCopy,
}) => (
	<div style={{ marginRight: "20px" }}>
		<Row gaps="10px*" align="center">
			<Button onClick={onAdd} icon={<Icon id="plus" size={16} />} />
			<Button
				variant="secondary"
				icon={<Icon id="pencil" size={20} />}
				onClick={onEdit}
			/>
			<Button
				variant="secondary"
				icon={<Icon id="trash" size={20} />}
				onClick={onDelete}
			/>
			<Button
				variant="secondary"
				icon={<Icon id="copy" size={20} />}
				onClick={onCopy}
			/>
		</Row>
	</div>
);

declare namespace ControlButtons {
	interface Props {
		onAdd: () => void;
		onEdit: () => void;
		onDelete: () => void;
		onCopy: () => void;
	}
}

export default ControlButtons;
