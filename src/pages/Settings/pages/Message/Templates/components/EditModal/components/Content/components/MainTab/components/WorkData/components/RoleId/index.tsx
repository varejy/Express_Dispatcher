import React, {
	Dispatch,
	RefAttributes,
	useCallback,
	useMemo,
	useState,
} from "react";
import { Option, Select, react } from "uikit";
import LabeledField from "../../../../../../../../../../../../../../../components/LabeledField";
import useModelSubscribe from "../../../../../../../../../../../../../../../hooks/useModelSubscribe2";
import Role from "../../../../../../../../../../../../../../../services/Role";
import InternalController from "./Controller";

const RoleId = react.withController<RoleId.PropsBase, RoleId.Controller>(
	({
		controller,

		value,

		onChange,
	}) => {
		const roleData = useModelSubscribe(
			{ assignableTo: "dispatcher" },
			Role,
		);

		const roles = useMemo(() => roleData.models ?? [], [roleData.models]);

		const [error, setError] = useState(false);

		const selectOptions = useMemo<Option<number>[]>(
			() =>
				roles.map((role) => ({
					key: role.id,
					label: role.name,
					value: role.id,
				})),
			[roles],
		);

		const selectOnSelect = useCallback(
			(option: Option<RoleId.NewValue>) => {
				setError(false);

				onChange(option.value);
			},
			[onChange],
		);

		controller.setContext({ value, setError });

		return (
			<LabeledField label="Должность">
				<Select
					value={value}
					error={error}
					placeholder="Должность"
					options={selectOptions}
					onSelect={selectOnSelect}
				/>
			</LabeledField>
		);
	},
	InternalController,
);

declare namespace RoleId {
	type Ref = InternalController | null;

	type Controller = InternalController;

	type Value = number | undefined;
	type NewValue = number;

	interface PropsBase {
		value: Value;

		onChange: Dispatch<NewValue>;
	}

	type Props = PropsBase & RefAttributes<Ref>;
}

export default RoleId;
