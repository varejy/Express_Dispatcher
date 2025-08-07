import React, { Dispatch, FC, useMemo } from "react";
import { Option } from "uikit";
import useModelSubscribe from "../../../../../../../../../../../../../../hooks/useModelSubscribe";
import LabeledField from "../../../../../../../../../../../../../../components/LabeledField";
import MultiSelectWithModal from "../../../../../../../../../../../../../../components/MultiSelectWithModal";
import Service from "../../../../../../../../../../../../../../services/Service";
import Language from "../../../../../../../../../../../../../../services/Language";

const Services: FC<Services.Props> = ({
	value,

	disabled,

	language,
	taxiServiceIds,

	onChange,
}) => {
	const data = useModelSubscribe(
		{
			taxiServiceIds,
			availableForExecutor: true,
		},
		Service,
	);
	const items = useMemo(() => data?.cache ?? [], [data?.cache]);

	const options = useMemo<Option<number>[]>(
		() =>
			items.map((item) => ({
				key: item.id,
				value: item.id,
				label: item.name[language],
			})),
		[items, language],
	);

	return (
		<LabeledField label="Услуги">
			<MultiSelectWithModal
				value={value}
				disabled={disabled}
				title="Услуги"
				options={options}
				onChange={
					onChange as unknown as Dispatch<MultiSelectWithModal.Value>
				}
			/>
		</LabeledField>
	);
};

declare namespace Services {
	type Value = number[];

	interface Props {
		value: Value;

		disabled: boolean;

		language: Language;
		taxiServiceIds: number[];

		onChange: Dispatch<Value>;
	}
}

export default Services;
