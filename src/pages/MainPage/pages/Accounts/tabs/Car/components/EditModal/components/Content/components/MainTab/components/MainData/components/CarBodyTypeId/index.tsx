import React, {
	Dispatch,
	RefAttributes,
	useCallback,
	useMemo,
	useState,
} from "react";
import { Option, Select, react } from "uikit";
import LabeledField from "../../../../../../../../../../../../../../../../components/LabeledField";
import InternalController from "./Controller";

const CarBodyTypeId = react.withController<
	CarBodyTypeId.Props,
	CarBodyTypeId.Controller
>(
	({
		controller,

		value,

		disabled,

		onChange,
	}) => {
		const [error, setError] = useState(false);

		const selectOptions = useMemo<Option<number>[]>(() => [], []);

		const selectOnSelect = useCallback(
			(option: Option<CarBodyTypeId.NewValue>) => {
				setError(false);

				onChange(option.value);
			},
			[onChange],
		);

		controller.setContext({ value, setError });

		return (
			<LabeledField label="Тип кузова">
				<Select
					value={value}
					disabled={selectOptions.length < 2 || disabled}
					error={error}
					placeholder="Тип кузова"
					options={selectOptions}
					onSelect={selectOnSelect}
				/>
			</LabeledField>
		);
	},
	InternalController,
);

declare namespace CarBodyTypeId {
	type Ref = InternalController | null;

	type Controller = InternalController;

	type Value = number | undefined;
	type NewValue = number;

	interface PropsBase {
		value: Value;

		taxiServiceIds: number[];
		disabled: boolean;

		onChange: Dispatch<NewValue>;
	}

	type Props = PropsBase & RefAttributes<Ref>;
}

export default CarBodyTypeId;
