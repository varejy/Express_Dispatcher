import React, { FC } from "react";
import Root from "./components/Root";
import Text from "./components/Text";

const AddItem: FC<AddItem.Props> = ({ disabled, onClick }) => (
	<Root
		disabled={disabled}
		align="center"
		justify="center"
		gaps="5px*"
		onClick={onClick}
	>
		<Text>Добавить файл</Text>
	</Root>
);

declare namespace AddItem {
	interface Props {
		disabled: boolean;

		onClick?: () => void;
	}
}

export default AddItem;
