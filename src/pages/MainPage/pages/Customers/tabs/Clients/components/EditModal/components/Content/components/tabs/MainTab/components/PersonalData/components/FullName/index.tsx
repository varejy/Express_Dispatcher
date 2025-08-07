import React, { Dispatch, FC } from "react";
import { TextBox } from "uikit";
import { useTranslation } from "react-i18next";
import LabeledField from "../../../../../../../../../../../../../../../../../components/LabeledField";
import useObjectEditor from "../../../../../../../../../../../../../../../../../hooks/useObjectEditor";

declare namespace FullName {
	interface Value {
		name: string;
		surname?: string;
		fatherName?: string;
	}

	interface Props {
		value: Value;

		onChange: Dispatch<Value>;
	}
}

const FullName: FC<FullName.Props> = ({ value, onChange }) => {
	const { t } = useTranslation();
	const nameLocale =
		t(`mainPage.customers.clients.main.personalData.name`) || "Name";
	const surnameLocale =
		t(`mainPage.customers.clients.main.personalData.surname`) || "Surname";
	const fatherNameLocale =
		t(`mainPage.customers.clients.main.personalData.fatherName`) ||
		"Father name";

	const valueEditor = useObjectEditor(value, onChange);

	const name = valueEditor.useGetter("name");
	const setName = valueEditor.useSetter("name");

	const surname = valueEditor.useGetter("surname");
	const setSurname = valueEditor.useSetter("surname");

	const fatherName = valueEditor.useGetter("fatherName");
	const setFatherName = valueEditor.useSetter("fatherName");

	return (
		<>
			<LabeledField label={surnameLocale}>
				<TextBox.TextBox
					style={{
						minHeight: "32px",
						flex: "1 0 0",
					}}
					autoComplete="off"
					placeholder={surnameLocale}
					value={surname}
					onChange={setSurname}
				/>
			</LabeledField>
			<LabeledField label={nameLocale}>
				<TextBox.TextBox
					style={{
						minHeight: "32px",
						flex: "1 0 0",
					}}
					autoComplete="off"
					placeholder={nameLocale}
					value={name}
					onChange={setName}
				/>
			</LabeledField>
			<LabeledField label={fatherNameLocale}>
				<TextBox.TextBox
					style={{
						minHeight: "32px",
						flex: "1 0 0",
					}}
					autoComplete="off"
					placeholder={fatherNameLocale}
					value={fatherName}
					onChange={setFatherName}
				/>
			</LabeledField>
		</>
	);
};

export default FullName;
