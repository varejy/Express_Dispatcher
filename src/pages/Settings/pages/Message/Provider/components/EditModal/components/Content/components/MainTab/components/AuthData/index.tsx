import React, { Dispatch, RefAttributes, memo, useEffect, useState } from "react";
import { Column, Row, TextBox, react } from "uikit";
import LabeledField from "../../../../../../../../../../../../../components/LabeledField";
import InternalController from "./Controller";
import useObjectEditor from "../../../../../../../../../../../../../hooks/useObjectEditor";

const AuthDataBase = react.withController<
	AuthData.PropsBase,
	AuthData.Controller
>(({ controller, value, onChange, validation }) => {
	const valueEditor = useObjectEditor(value, onChange);

	const hostValue = valueEditor.useGetter("host");
	const portValue = valueEditor.useGetter("port");
	const loginValue = valueEditor.useGetter("login");
	const passwordValue = valueEditor.useGetter("password");

	const hostOnChange = valueEditor.useSetter("host");
	const portOnChange = valueEditor.useSetter("port");
	const loginOnChange = valueEditor.useSetter("login");
	const passwordOnChange = valueEditor.useSetter("password");

	return (
		<Column gaps="10px">
			<Row gaps="16px*2">
				<LabeledField label="Хост*">
					<TextBox.TextBox
						error={validation.host}
						value={hostValue}
						onChange={(e) => {
							hostOnChange(e);
							delete validation.host;
						}}
					/>
				</LabeledField>
				<LabeledField label="Порт*">
					<TextBox.TextBox
						error={validation.port}
						value={portValue as string}
						onChange={(e) => {
							portOnChange(e);
							delete validation.port;
						}}
					/>
				</LabeledField>
			</Row>
			<Row gaps="16px*2">
				<LabeledField label="Логин (system_id)*">
					<TextBox.TextBox
						error={validation.login}
						value={loginValue}
						onChange={(e) => {
							loginOnChange(e);
							delete validation.login;
						}}
					/>
				</LabeledField>
				<LabeledField label="Пароль*">
					<TextBox.TextBox
						error={validation.password}
						value={passwordValue}
						onChange={(e) => {
							passwordOnChange(e);
							delete validation.password;
						}}
					/>
				</LabeledField>
			</Row>
		</Column>
	);
}, InternalController);

const AuthData = memo(AuthDataBase);

declare namespace AuthData {
	type Ref = InternalController;

	type Controller = InternalController;

	interface Value {
		host: string;
		port: string | number;
		login: string;
		password: string;
	}

	interface PropsBase {
		value: Value;
		validation: any;

		onChange: Dispatch<Value>;
	}

	type Props = PropsBase & RefAttributes<Ref>;
}

export default AuthData;
