import React, { Dispatch, FC } from "react";
import { Select } from "uikit";
import { statuses } from "./constants";
import LabeledField from "../../../../../../../../../../../../../../../components/LabeledField";

const Status: FC<Status.Props> = ({
	value,

	onChange,
}) => (
	<LabeledField label="Статус">
		<Select
			value={value}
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

		onChange: Dispatch<Value>;
	}
}

export default Status;
