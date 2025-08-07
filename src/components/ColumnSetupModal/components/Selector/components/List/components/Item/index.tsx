import React, { Dispatch, FC, MouseEvent, useCallback } from "react";
import { CheckBoxWithContent } from "uikit";
import Root from "./components/Root";
import Label from "./components/Label";

const Item: FC<Item.Props> = ({ selected, label, onChangeSelected }) => {
	const rootOnClick = useCallback(
		(event: MouseEvent<HTMLDivElement>) => {
			event.stopPropagation();
			event.preventDefault();

			onChangeSelected(!selected);
		},
		[onChangeSelected, selected],
	);

	return (
		<Root align="center" onClick={rootOnClick}>
			<CheckBoxWithContent
				value={selected}
				onChange={onChangeSelected}
				gap="12px"
			>
				<Label>{label}</Label>
			</CheckBoxWithContent>
		</Root>
	);
};

declare namespace Item {
	interface Props {
		selected: boolean;

		label: string;

		onChangeSelected: Dispatch<boolean>;
	}
}

export default Item;
