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
import useModelSubscribe from "../../../../../../../../../../../../../../../../hooks/useModelSubscribe";
import InternalController from "./Controller";
import mapByKey from "../../../../../../../../../../../../../../../../utils/mapByKey";
import Dispatcher from "../../../../../../../../../../../../../../../../services/Dispatcher";

const ResponsibleDispatcherId = react.withController<
	ResponsibleDispatcherId.PropsBase,
	ResponsibleDispatcherId.Controller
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

		const modelData = useModelSubscribe(
			{
				taxiServiceIds,
			},
			Dispatcher,
		);

		const items = useMemo(() => modelData?.cache ?? [], [modelData?.cache]);

		const [error, setError] = useState(false);

		const selectOptions = useMemo<Option<number>[]>(
			() =>
				items.map((item) => ({
					key: item.id,
					label: [
						item.person?.lastName ?? "",
						item.person?.firstName ?? "",
						item.person?.fatherName ?? "",
					]
						.join(" ")
						.trim(),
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

declare namespace ResponsibleDispatcherId {
	type Ref = InternalController | null;

	type Controller = InternalController;

	type Value = number | undefined;
	type NewValue = number;

	interface PropsBase {
		value: Value;

		disabled: boolean;
		taxiServiceId?: number;

		onChange: Dispatch<NewValue>;
	}

	type Props = PropsBase & RefAttributes<Ref>;
}

export default ResponsibleDispatcherId;
