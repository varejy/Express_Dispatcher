import React, {
	Dispatch,
	Key,
	RefAttributes,
	useCallback,
	useMemo,
	useState,
} from "react";
import { MultiSelect, Option, react } from "uikit";
import LabeledField from "../../../../../../../../../../../../../../../../components/LabeledField";
import useModelSubscribe from "../../../../../../../../../../../../../../../../hooks/useModelSubscribe2";
import Role from "../../../../../../../../../../../../../../../../services/Role";
import InternalController from "./Controller";
import mapByKey from "../../../../../../../../../../../../../../../../utils/mapByKey";

const RoleIds = react.withController<RoleIds.PropsBase, RoleIds.Controller>(
	({
		controller,

		value,

		disabled,
		taxiServiceIds,

		onChange,
	}) => {
		const roleData = useModelSubscribe(
			{ taxiServiceIds, assignableTo: "dispatcher" },
			Role,
		);

		const roles = useMemo(() => roleData.models, [roleData.models]);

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

		const selectOptionByKey = useMemo(
			() => mapByKey(selectOptions, "key"),
			[selectOptions],
		);

		const selectOnChange = useCallback(
			(keys: Key[]) => {
				setError(false);

				onChange(keys.map((key) => selectOptionByKey[key].value));
			},
			[onChange, selectOptionByKey],
		);
		controller.setContext({ value, setError });

		return (
			<LabeledField label="Должности">
				<MultiSelect
					value={value}
					disabled={disabled}
					error={error}
					placeholder="Не выбрано"
					options={selectOptions}
					onChange={selectOnChange}
				/>
			</LabeledField>
		);
	},
	InternalController,
);

declare namespace RoleIds {
	type Ref = InternalController | null;

	type Controller = InternalController;

	type Value = number[];

	interface PropsBase {
		value: Value;

		disabled: boolean;
		taxiServiceIds: number[];

		onChange: Dispatch<Value>;
	}

	type Props = PropsBase & RefAttributes<Ref>;
}

export default RoleIds;
