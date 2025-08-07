import React, { Dispatch, FC } from "react";
import { Select } from "uikit";
import formatNumberWithSpaces from "../../../../../../../../../../../../utils/formatNumberWithSpaces";
import Root from "./components/Root";
import { sizes } from "./constants";

const PageSizeSelector: FC<PageSizeSelector.Props> = ({
	total,
	value,

	onChange,
}) => (
	<Root align="center" gaps="8px*" sizes="auto! 70px! auto!">
		<div>Показано</div>
		<Select
			options={sizes}
			direction="up"
			value={value.toString()}
			onSelect={(option) => onChange(option.value)}
		/>
		<div>из {formatNumberWithSpaces(total)}</div>
	</Root>
);

declare namespace PageSizeSelector {
	interface Props {
		total: number;
		value: number;

		onChange: Dispatch<number>;
	}
}

export default PageSizeSelector;
