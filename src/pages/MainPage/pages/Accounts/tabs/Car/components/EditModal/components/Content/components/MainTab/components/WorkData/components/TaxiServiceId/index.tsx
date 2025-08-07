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
import Language from "../../../../../../../../../../../../../../../../services/Language";
import TaxiService from "../../../../../../../../../../../../../../../../services/TaxiService";

const TaxiServiceId = react.withController<
	TaxiServiceId.PropsBase,
	TaxiServiceId.Controller
>(
	({
		controller,

		value,

		disabled,
		language,
		companyId,

		onChange,
	}) => {
		const modelData = useModelSubscribe({}, TaxiService);

		const items = useMemo(() => modelData?.cache ?? [], [modelData?.cache]);

		const [error, setError] = useState(false);

		const selectOptions = useMemo<Option<number>[]>(
			() =>
				items
					.filter((item) => item.company.id === companyId)
					.map((item) => ({
						key: item.id,
						label: item.settlement[language],
						value: item.id,
					})),
			[companyId, items, language],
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

declare namespace TaxiServiceId {
	type Ref = InternalController | null;

	type Controller = InternalController;

	type Value = number | undefined;
	type NewValue = number;

	interface PropsBase {
		value: Value;

		disabled: boolean;
		language: Language;
		companyId?: number;

		onChange: Dispatch<NewValue>;
	}

	type Props = PropsBase & RefAttributes<Ref>;
}

export default TaxiServiceId;
