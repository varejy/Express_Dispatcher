/* eslint-disable react-hooks/rules-of-hooks */

import React, {
	Dispatch,
	RefAttributes,
	memo,
	useCallback,
	useState,
} from "react";
import { Row, TextBox, react } from "uikit";
import LabeledField from "../../../../../../../../../../../../../../../../components/LabeledField";
import useObjectEditor from "../../../../../../../../../../../../../../../../hooks/useObjectEditor";
import InternalController from "./Controller";

const Authorization = memo(
	react.withController<Authorization.PropsBase, Authorization.Controller>(
		({ controller, value, disabled, onChange }) => {
			const valueEditor = useObjectEditor(value, onChange);

			const [loginError, setLoginError] = useState(false);

			const loginOnChange = useCallback(
				(login: string) => {
					setLoginError(false);

					valueEditor.set("login", login);
				},
				[valueEditor],
			);

			const [passwordError, setPasswordError] = useState(false);

			const passwordOnChange = useCallback(
				(password: string) => {
					setPasswordError(false);

					valueEditor.set("password", password);
				},
				[valueEditor],
			);

			controller.setContext({ value, setLoginError, setPasswordError });

			return (
				<Row gaps="8px*" sizes="275.5px*">
					<LabeledField label="Логин">
						<TextBox.TextBox
							value={valueEditor.get("login")}
							disabled={disabled}
							style={{
								minHeight: "32px",
								flex: "1 0 0",
							}}
							autoComplete="off"
							placeholder="Логин"
							error={loginError}
							onChange={loginOnChange}
						/>
					</LabeledField>
					<LabeledField label="Пароль">
						<TextBox.TextBox
							value={valueEditor.get("password") ?? "********"}
							disabled={disabled}
							style={{
								minHeight: "32px",
								flex: "1 0 0",
							}}
							type="password"
							autoComplete="new-password"
							placeholder="Пароль"
							error={passwordError}
							onChange={passwordOnChange}
						/>
					</LabeledField>
				</Row>
			);
		},
		InternalController,
	),
);

declare namespace Authorization {
	type Ref = InternalController | null;

	type Controller = InternalController;

	interface Value {
		login: string;
		password?: string;
	}

	interface PropsBase {
		value: Value;

		disabled: boolean;

		onChange: Dispatch<Value>;
	}

	type Props = PropsBase & RefAttributes<Ref>;
}

export default Authorization;
