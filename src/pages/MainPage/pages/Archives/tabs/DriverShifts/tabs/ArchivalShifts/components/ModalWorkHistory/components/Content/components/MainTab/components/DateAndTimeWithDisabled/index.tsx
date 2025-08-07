import React, { FC, useState } from "react";
import { DatePicker, Row, TimeInput } from "uikit";
import Root, { StyledDatePicker, StyledTimeInput } from "./Root";

type Props = {
	disabled?: boolean;
	value: Date;
	onChange: () => any;
};

const DateAndTimeWithDisabled: FC<Props> = ({ disabled, value }) => {
	const [a, setA] = useState();
	return (
		<Root>
			<StyledDatePicker disabled={disabled} />
			<StyledTimeInput value={value} disabled={disabled} />
		</Root>
	);
};

export default DateAndTimeWithDisabled;
