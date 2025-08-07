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

const CarBrandId = react.withController<
	CarBrandId.Props,
	CarBrandId.Controller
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
			(option: Option<CarBrandId.NewValue>) => {
				setError(false);

				onChange(option.value);
			},
			[onChange],
		);

		controller.setContext({ value, setError });

		return (
			<LabeledField label="Марка транспорта">
				<Select
					value={value}
					disabled={selectOptions.length < 2 || disabled}
					error={error}
					placeholder="Марка транспорта"
					options={selectOptions}
					onSelect={selectOnSelect}
				/>
			</LabeledField>
		);
	},
	InternalController,
);

declare namespace CarBrandId {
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

export default CarBrandId;
