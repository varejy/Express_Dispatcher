import React, { Dispatch, RefAttributes, memo, useState } from "react";
import { CheckBox, Column, Row, Stepper, react } from "uikit";
import FieldsContainer from "../../../../../../../../../../../../../components/FieldsContainer";
import InternalController from "./Controller";
import useObjectEditor from "../../../../../../../../../../../../../hooks/useObjectEditor";

const CheckMessageDataBase = react.withController<
	CheckMessageData.PropsBase,
	CheckMessageData.Controller
>(({ controller, value, onChange }) => {
	const valueEditor = useObjectEditor(value, onChange);

	const isPassiveModeValue = valueEditor.useGetter("isPassiveMode");
	const isActiveModeValue = valueEditor.useGetter("isActiveMode");
	const isPassiveModeDelayValue = valueEditor.useGetter("isPassiveModeDelay");
	const passiveModeDelayValue = valueEditor.useGetter("passiveModeDelay");
	const activeModeDelayValue = valueEditor.useGetter("activeModeDelay");

	const isPassiveModeOnChange = valueEditor.useSetter("isPassiveMode");
	const isActiveModeOnChange = valueEditor.useSetter("isActiveMode");
	const isPassiveModeDelayOnChange = valueEditor.useSetter("isPassiveModeDelay");
	const passiveModeDelayOnChange = valueEditor.useSetter("passiveModeDelay");
	const activeModeDelayOnChange = valueEditor.useSetter("activeModeDelay");
	return (
		<FieldsContainer label="Режим проверки состояния сообщения">
			<Column gaps="10px*3">
				<Row>
					<CheckBox
						label="Пассивный (deliver_sm) [esm_class=Delivery_receipt])"
						value={isPassiveModeValue}
						onChange={isPassiveModeOnChange}
					/>
				</Row>
				<Row>
					<CheckBox
						label="Активный (query_sm)"
						value={isActiveModeValue}
						onChange={isActiveModeOnChange}
					/>
				</Row>
				<Column gaps="10px" style={{ marginLeft: 25 }}>
					<Row gaps="10px*3" align="center">
						<CheckBox label="Задержка при наличии пассивного режима"
							value={isPassiveModeDelayValue}
							onChange={isPassiveModeDelayOnChange}
						/>
						<Stepper
							value={passiveModeDelayValue}
							onChange={passiveModeDelayOnChange}
							min={0}
						/>
						<span>Секунд</span>
					</Row>
					<Row gaps="123px 10px" align="center">
						<span>Интервал между запросами</span>
						<Stepper
							value={activeModeDelayValue}
							onChange={activeModeDelayOnChange}
							min={0}
						/>
						<span>Секунд</span>
					</Row>
				</Column>
			</Column>
		</FieldsContainer>
	);
}, InternalController);

const CheckMessageData = memo(CheckMessageDataBase);

declare namespace CheckMessageData {
	type Ref = InternalController;

	type Controller = InternalController;

	interface Value {
		isPassiveMode: boolean;
		isActiveMode: boolean;
		isPassiveModeDelay: boolean;
		passiveModeDelay: number;
		activeModeDelay: number;
	}

	interface PropsBase {
		value: Value;

		onChange: Dispatch<Value>;
	}

	type Props = PropsBase & RefAttributes<Ref>;
}

export default CheckMessageData;
