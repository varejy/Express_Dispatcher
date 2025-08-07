import React, {
	Dispatch,
	Key,
	RefAttributes,
	useCallback,
	useMemo,
	useState,
} from "react";
import { Option, Select, react } from "uikit";
import LabeledField from "../../../../../../../../../../../../../../../../components/LabeledField";
import useModelSubscribe from "../../../../../../../../../../../../../../../../hooks/useModelSubscribe2";
import InternalController from "./Controller";
import mapByKey from "../../../../../../../../../../../../../../../../utils/mapByKey";
import CarPark from "../../../../../../../../../../../../../../../../services/CarPark";

const CarParkId = react.withController<
	CarParkId.PropsBase,
	CarParkId.Controller
>(
	({
		controller,

		value,

		disabled,
		taxiServiceId,

		onChange,
	}) => {
		const taxiServiceIds = useMemo(
			() => (typeof taxiServiceId === "number" ? [taxiServiceId] : []),
			[taxiServiceId],
		);

		const modelData = useModelSubscribe({ taxiServiceIds }, CarPark);

		const items = useMemo(() => modelData.models, [modelData.models]);

		const [error, setError] = useState(false);

		const selectOptions = useMemo<Option<number>[]>(
			() =>
				items.map((item) => ({
					key: item.id,
					label: item.name,
					value: item.id,
				})),
			[items],
		);

		const selectOptionByKey = useMemo(
			() => mapByKey(selectOptions, "key"),
			[selectOptions],
		);

		const selectOnChange = useCallback(
			(key: Key) => {
				setError(false);

				onChange(selectOptionByKey[key].value);
			},
			[onChange, selectOptionByKey],
		);

		controller.setContext({ value, setError });

		return (
			<LabeledField label="Автопарк">
				<Select
					value={value}
					disabled={disabled}
					error={error}
					placeholder="Автопарк"
					options={selectOptions}
					onChange={selectOnChange}
				/>
			</LabeledField>
		);
	},
	InternalController,
);

declare namespace CarParkId {
	type Ref = InternalController | null;

	type Controller = InternalController;

	type Value = number | undefined;
	type NewValue = number;

	interface PropsBase {
		value: Value;

		disabled: boolean;
		taxiServiceId: number;

		onChange: Dispatch<NewValue>;
	}

	type Props = PropsBase & RefAttributes<Ref>;
}

export default CarParkId;
