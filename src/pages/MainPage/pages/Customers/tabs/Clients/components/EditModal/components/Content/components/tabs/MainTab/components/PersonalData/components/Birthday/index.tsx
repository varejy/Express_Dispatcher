import React, { Dispatch, FC } from "react";
import { DatePicker, Row } from "uikit";
import { useTranslation } from "react-i18next";
import LabeledField from "../../../../../../../../../../../../../../../../../components/LabeledField";
import useObjectEditor from "../../../../../../../../../../../../../../../../../hooks/useObjectEditor";
import useDatePickerLocale from "../../../../../../../../../../../../../../../../../hooks/useDatePickerLocale";

declare namespace Birthday {
	interface Value {
		birthday: Date | null | undefined;
	}

	interface Props {
		value: Value;

		onChange: Dispatch<Value>;
	}
}

const Birthday: FC<Birthday.Props> = ({ value, onChange }) => {
	const { t } = useTranslation();

	const valueEditor = useObjectEditor(value, onChange);
	const birthday = valueEditor.useGetter("birthday") || undefined;
	const setBirthday = valueEditor.useSetter("birthday");

	return (
		<LabeledField
			label={
				t(`mainPage.customers.clients.main.personalData.birthDate`) ||
				"Birth date"
			}
		>
			<DatePicker
				locale={useDatePickerLocale()}
				value={birthday}
				onChange={setBirthday}
			/>
		</LabeledField>
	);
};

export default Birthday;
