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
import Company from "../../../../../../../../../../../../../../../../services/Company";
import Language from "../../../../../../../../../../../../../../../../services/Language";

const CompanyId = react.withController<
	CompanyId.PropsBase,
	CompanyId.Controller
>(
	({
		controller,

		value,

		disabled,
		language,

		onChange,
	}) => {
		const modelData = useModelSubscribe({}, Company);

		const items = useMemo(() => modelData?.cache ?? [], [modelData?.cache]);

		const [error, setError] = useState(false);

		const selectOptions = useMemo<Option<number>[]>(
			() =>
				items.map((item) => ({
					key: item.id,
					label: item.name[language],
					value: item.id,
				})),
			[items, language],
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

declare namespace CompanyId {
	type Ref = InternalController | null;

	type Controller = InternalController;

	type Value = number | undefined;
	type NewValue = number;

	interface PropsBase {
		value: Value;

		disabled: boolean;
		language: Language;

		onChange: Dispatch<NewValue>;
	}

	type Props = PropsBase & RefAttributes<Ref>;
}

export default CompanyId;
