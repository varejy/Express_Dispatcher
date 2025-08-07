import React, {
	Dispatch,
	RefAttributes,
	useCallback,
	useMemo,
	useState,
} from "react";
import { Option, Select, react } from "uikit";
import LabeledField from "../../../../../../../../../../../../../../../../components/LabeledField";
import Language from "../../../../../../../../../../../../../../../../services/Language";
import useModelSubscribe from "../../../../../../../../../../../../../../../../hooks/useModelSubscribe";
import TaxiService from "../../../../../../../../../../../../../../../../services/TaxiService";
import InternalController from "./Controller";

const DefaultTaxiServiceId = react.withController<
	DefaultTaxiServiceId.Props,
	DefaultTaxiServiceId.Controller
>(
	({
		controller,

		value,

		disabled,
		language,
		options,

		onChange,
	}) => {
		const taxiServiceData = useModelSubscribe({}, TaxiService);

		const taxiServices = useMemo(
			() => taxiServiceData?.cache ?? [],
			[taxiServiceData?.cache],
		);

		const filteredTaxiServices = useMemo(
			() =>
				taxiServices.filter((taxiService) =>
					options.includes(taxiService.id),
				),
			[options, taxiServices],
		);

		const [error, setError] = useState(false);

		const selectOptions = useMemo<Option<number>[]>(
			() =>
				filteredTaxiServices.map((taxiService) => ({
					key: taxiService.id,
					label: taxiService.settlement[language],
					value: taxiService.id,
				})),
			[filteredTaxiServices, language],
		);

		const selectOnSelect = useCallback(
			(option: Option<DefaultTaxiServiceId.NewValue>) => {
				setError(false);

				onChange(option.value);
			},
			[onChange],
		);

		controller.setContext({ value, setError });

		return (
			<LabeledField label="Филиал по умолчанию в карточке заказа">
				<Select
					value={value}
					disabled={selectOptions.length < 2 || disabled}
					error={error}
					placeholder="Филиал по умолчанию в карточке заказа"
					options={selectOptions}
					onSelect={selectOnSelect}
				/>
			</LabeledField>
		);
	},
	InternalController,
);

declare namespace DefaultTaxiServiceId {
	type Ref = InternalController | null;

	type Controller = InternalController;

	type Value = number | undefined;
	type NewValue = number;

	interface PropsBase {
		value: Value;

		disabled: boolean;
		language: Language;
		options: number[];

		onChange: Dispatch<NewValue>;
	}

	type Props = PropsBase & RefAttributes<Ref>;
}

export default DefaultTaxiServiceId;
