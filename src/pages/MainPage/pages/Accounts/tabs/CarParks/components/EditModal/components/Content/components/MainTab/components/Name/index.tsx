import React, { Dispatch, RefAttributes, useCallback, useState } from "react";
import { Row, TextBox, react } from "uikit";
import InternalController from "./Controller";
import useObjectEditor from "../../../../../../../../../../../../../../hooks/useObjectEditor";
import LabeledField from "../../../../../../../../../../../../../../components/LabeledField";

const Name = react.withController<Name.PropsBase, Name.Controller>(
	({ controller, value, onChange }) => {
		const valueEditor = useObjectEditor(value, onChange);

		const [nameError, setNameError] = useState(false);

		const ruNameOnChange = useCallback(
			(lastName: string) => {
				valueEditor.set("ru", lastName);
			},
			[valueEditor],
		);

		const ukNameOnChange = useCallback(
			(firstName: string) => {
				setNameError(false);

				valueEditor.set("uk", firstName);
			},
			[valueEditor],
		);

		const enNameOnChange = useCallback(
			(fatherName: string) => valueEditor.set("en", fatherName),
			[valueEditor],
		);

		controller.setContext({ value, setNameError });

		return (
			<>
				<LabeledField label="Название РУ">
					<TextBox.TextBox
						style={{
							minHeight: "32px",
							flex: "1 0 0",
						}}
						autoComplete="off"
						placeholder="Название РУ"
						error={nameError}
						value={valueEditor.get("ru")}
						onChange={ruNameOnChange}
					/>
				</LabeledField>
				<LabeledField label="Название УК">
					<TextBox.TextBox
						style={{
							minHeight: "32px",
							flex: "1 0 0",
						}}
						autoComplete="off"
						placeholder="Название УК"
						error={nameError}
						value={valueEditor.get("uk")}
						onChange={ukNameOnChange}
					/>
				</LabeledField>
				<LabeledField label="Название EN">
					<TextBox.TextBox
						style={{
							minHeight: "32px",
							flex: "1 0 0",
						}}
						autoComplete="off"
						placeholder="Название EN"
						error={nameError}
						value={valueEditor.get("en")}
						onChange={enNameOnChange}
					/>
				</LabeledField>
			</>
		);
	},
	InternalController,
);

declare namespace Name {
	type Ref = InternalController | null;

	type Controller = InternalController;

	interface Value {
		ru: string;
		uk: string;
		en: string;
	}

	interface PropsBase {
		value: Value;

		onChange: Dispatch<Value>;
	}

	type Props = PropsBase & RefAttributes<Ref>;
}

export default Name;
