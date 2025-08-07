/* eslint-disable react-hooks/rules-of-hooks */

import React, {
	Dispatch,
	RefAttributes,
	memo,
	useCallback,
	useState,
} from "react";
import { Row, TextBox, react } from "uikit";
import LabeledField from "../../../../../../../../../../../../../../../components/LabeledField";
import InternalController from "./Controller";
import useObjectEditor from "../../../../../../../../../../../../../../../hooks/useObjectEditor";

const FullName = memo(
	react.withController<FullName.PropsBase, FullName.Controller>(
		({ controller, value, onChange }) => {
			const valueEditor = useObjectEditor(value, onChange);

			const [firstNameError, setFirstNameError] = useState(false);

			const lastNameOnChange = useCallback(
				(lastName: string) => {
					valueEditor.set("lastName", lastName);
				},
				[valueEditor],
			);

			const firstNameOnChange = useCallback(
				(firstName: string) => {
					setFirstNameError(false);

					valueEditor.set("firstName", firstName);
				},
				[valueEditor],
			);

			const fatherNameOnChange = useCallback(
				(fatherName: string) =>
					valueEditor.set("fatherName", fatherName),
				[valueEditor],
			);

			controller.setContext({ value, setFirstNameError });

			return (
				<Row sizes="275.5px*" gaps="8px*">
					<LabeledField label="Фамилия">
						<TextBox.TextBox
							style={{
								minHeight: "32px",
								flex: "1 0 0",
							}}
							autoComplete="off"
							placeholder="Фамилия"
							value={valueEditor.get("lastName")}
							onChange={lastNameOnChange}
						/>
					</LabeledField>
					<LabeledField label="Имя">
						<TextBox.TextBox
							style={{
								minHeight: "32px",
								flex: "1 0 0",
							}}
							autoComplete="off"
							placeholder="Имя"
							error={firstNameError}
							value={valueEditor.get("firstName")}
							onChange={firstNameOnChange}
						/>
					</LabeledField>
					<LabeledField label="Отчество">
						<TextBox.TextBox
							style={{
								minHeight: "32px",
								flex: "1 0 0",
							}}
							autoComplete="off"
							placeholder="Отчество"
							value={valueEditor.get("fatherName")}
							onChange={fatherNameOnChange}
						/>
					</LabeledField>
				</Row>
			);
		},
		InternalController,
	),
);

declare namespace FullName {
	type Ref = InternalController | null;

	type Controller = InternalController;

	interface Value {
		firstName: string;
		lastName?: string;
		fatherName?: string;
	}

	interface PropsBase {
		value: Value;

		onChange: Dispatch<Value>;
	}

	type Props = PropsBase & RefAttributes<Ref>;
}

export default FullName;
