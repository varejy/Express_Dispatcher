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
import InternalController from "./Controller";
import mapByKey from "../../../../../../../../../../../../../../../../utils/mapByKey";
import CarPark from "../../../../../../../../../../../../../../../../services/CarPark";

const CarParkIds = react.withController<
	CarParkIds.PropsBase,
	CarParkIds.Controller
>(
	({
		value,

		disabled,
		taxiServiceIds,

		onChange,
	}) => {
		const modelData = useModelSubscribe({ taxiServiceIds }, CarPark);

		const items = useMemo(() => modelData.models, [modelData.models]);

		const [error, setError] = useState(false);

		const selectOptions = useMemo<Option<number>[]>(
			() =>
				items.map((role) => ({
					key: role.id,
					label: role.name,
					value: role.id,
				})),
			[items],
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

		return (
			<LabeledField label="Автопарки">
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

declare namespace CarParkIds {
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

export default CarParkIds;
