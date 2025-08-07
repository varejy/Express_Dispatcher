import React, { Dispatch, FC } from "react";
import { CheckBoxWithContent } from "uikit";
import Root from "./components/Root";

const Item: FC<Item.Props> = ({ value, label, onChange }) => (
	<Root onClick={() => onChange(!value)}>
		<CheckBoxWithContent value={value} gap="10px" onChange={onChange}>
			{label}
		</CheckBoxWithContent>
	</Root>
);

declare namespace Item {
	type Value = boolean;

	interface Props {
		value: Value;

		label: string;

		onChange: Dispatch<Value>;
	}
}

export default Item;
