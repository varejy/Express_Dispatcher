import React, { Dispatch, FC } from "react";
import { Select } from "uikit";
import { statuses } from "./constants";
import LabeledField from "../../../../../../../../../../../../../../../../components/LabeledField";

const Status: FC<Status.Props> = ({
	value,

	disabled,

	onChange,
}) => (
	<LabeledField label="Статус">
		<Select
			value={value}
			disabled={disabled}
			placeholder="Статус"
			options={statuses}
			onSelect={(option) => onChange(option.value)}
		/>
	</LabeledField>
);

declare namespace Status {
	type Value = "active" | "blocked" | "dismissed";

	interface Props {
		value?: Value;

		disabled: boolean;

		onChange: Dispatch<Value>;
	}
}

export default Status;
