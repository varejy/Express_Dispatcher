import React, { Dispatch, RefAttributes, memo, useState } from "react";
import { Column, RadioButton, Row, Stepper, react } from "uikit";
import FieldsContainer from "../../../../../../../../../../../../../components/FieldsContainer";
import InternalController from "./Controller";
import useObjectEditor from "../../../../../../../../../../../../../hooks/useObjectEditor";

const CheckConnectDataBase = react.withController<
	CheckConnectData.PropsBase,
	CheckConnectData.Controller
>(({ controller, value, onChange }) => {
	const [radioValue, setRadioValue] = useState(0);

	const valueEditor = useObjectEditor(value, onChange);

	const isEnquireLinkValue = valueEditor.useGetter("isEnquireLink");
	const enquireLinkValue = valueEditor.useGetter("enquireLink");

	const isEnquireLinkOnChange = valueEditor.useSetter("isEnquireLink");
	const enquireLinkOnChange = valueEditor.useSetter("enquireLink");

	return (
		<FieldsContainer label="Инициатор проверки соединения">
			<Column gaps="5px">
				<RadioButton.RadioButton
					onClick={() => { setRadioValue(0); isEnquireLinkOnChange(false); }}
					selected={!radioValue}
					label="Сервер (провайдер)"
				/>
				<Row gaps="10px*3" align="center">
					<RadioButton.RadioButton
						label="Сервер (провайдер)"
						onClick={() => { setRadioValue(1); isEnquireLinkOnChange(true); }}
						selected={!!radioValue}
					/>
					<Stepper
						value={enquireLinkValue}
						onChange={enquireLinkOnChange}
						min={10}
					/>
					<span>Секунд</span>
				</Row>
			</Column>
		</FieldsContainer>
	);
}, InternalController);

const CheckConnectData = memo(CheckConnectDataBase);

declare namespace CheckConnectData {
	type Ref = InternalController;

	type Controller = InternalController;

	interface Value {
		isEnquireLink: boolean;
		enquireLink: number;
		description: string;
		active: boolean;
	}

	interface PropsBase {
		value: Value;

		onChange: Dispatch<Value>;
	}

	type Props = PropsBase & RefAttributes<Ref>;
}

export default CheckConnectData;
