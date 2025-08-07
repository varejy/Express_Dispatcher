import React, { Dispatch, FC, RefAttributes, useMemo } from "react";
import { Option, Row, Select, react } from "uikit";
import { useTranslation } from "react-i18next";
import LabeledField from "../../../../../../../../../../../../../../../../../components/LabeledField";
import useObjectEditor from "../../../../../../../../../../../../../../../../../hooks/useObjectEditor";
import Gender from "../../../../../../../../../../../../../../../../../types/Gender";

declare namespace GenderSelect {
	interface Value {
		gender?: string;
	}

	interface Props {
		value: Value;

		onChange: Dispatch<Value>;
	}
}

const options: Option<Gender>[] = [
	{
		key: "unspecified",
		label: "genders.unspecified",
		value: "unspecified",
	},
	{
		key: "male",
		label: "genders.male",
		value: "male",
	},
	{
		key: "female",
		label: "genders.female",
		value: "female",
	},
];

const GenderSelect: FC<GenderSelect.Props> = ({ value, onChange }) => {
	const { t } = useTranslation();

	const valueEditor = useObjectEditor(value, onChange);
	const gender = valueEditor.useGetter("gender");
	const setGender = valueEditor.useSetter("gender");

	const localizedOptions = useMemo(
		() =>
			options.map((option) => ({
				...option,
				label: t(option.label),
			})),
		[t],
	);

	return (
		<LabeledField
			label={
				t(`mainPage.customers.clients.main.personalData.gender`) ||
				"Gender"
			}
		>
			<Select<Gender>
				value={gender || "unspecified"}
				onSelect={(option) => {
					switch (option.value) {
						case "male":
						case "female":
							setGender(option.value);
							break;

						default:
							setGender(undefined);
					}
				}}
				options={localizedOptions}
			/>
		</LabeledField>
	);
};

export default GenderSelect;
