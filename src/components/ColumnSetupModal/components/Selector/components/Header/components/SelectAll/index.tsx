import React, { Dispatch, FC } from "react";
import { CheckBoxWithContent } from "uikit";
import Root from "./components/Root";
import Label from "./components/Label";

const SelectAll: FC<SelectAll.Props> = (props) => (
	<Root {...props}>
		<Label>Выбрать все</Label>
	</Root>
);

declare namespace SelectAll {
	interface PropsBase {
		value: boolean;

		onChange: Dispatch<boolean>;
	}

	type Props = PropsBase & Omit<CheckBoxWithContent.Props, "children">;
}

export default SelectAll;
