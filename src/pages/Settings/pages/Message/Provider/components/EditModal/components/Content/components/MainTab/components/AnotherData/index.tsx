import React, { Dispatch, RefAttributes, memo, useState } from "react";
import { CheckBox, Row, Stepper, react } from "uikit";
import InternalController from "./Controller";
import useObjectEditor from "../../../../../../../../../../../../../hooks/useObjectEditor";

const AnotherDataBase = react.withController<
	AnotherData.PropsBase,
	AnotherData.Controller
>(({ controller, value, onChange }) => {
	const valueEditor = useObjectEditor(value, onChange);

	const isRequestsLimiterValue = valueEditor.useGetter("isRequestsLimiter");
	const maxRequestsValue = valueEditor.useGetter("maxRequests");
	const maxRequestsTimeValue = valueEditor.useGetter("maxRequestsTime");
	const addPlusValue = valueEditor.useGetter("addPlus");

	const isRequestsLimiterOnChange = valueEditor.useSetter("isRequestsLimiter");
	const maxRequestsOnChange = valueEditor.useSetter("maxRequests");
	const maxRequestsTimeOnChange = valueEditor.useSetter("maxRequestsTime");
	const addPlusOnChange = valueEditor.useSetter("addPlus");

	return (
		<>
			<Row gaps="10px*5" align="center">
				<CheckBox
					value={isRequestsLimiterValue}
					onChange={isRequestsLimiterOnChange}
					label="Максимальная скорость отправки"
				/>
				<Stepper
					onChange={maxRequestsOnChange}
					value={maxRequestsValue}
					min={0}
				/>
				<span>сообщений за</span>
				<Stepper
					onChange={maxRequestsTimeOnChange}
					value={maxRequestsTimeValue}
					min={0}
				/>
				<span>Секунд</span>
			</Row>
			<Row>
				<CheckBox
					value={addPlusValue}
					onChange={addPlusOnChange}
					label="Добавление “+” перед номером телефона"
				/>
			</Row>
		</>
	);
}, InternalController);

const AnotherData = memo(AnotherDataBase);

declare namespace AnotherData {
	type Ref = InternalController;

	type Controller = InternalController;

	interface Value {
		isRequestsLimiter: boolean;
		maxRequests: number;
		maxRequestsTime: number;
		addPlus: boolean;
	}

	interface PropsBase {
		value: Value;

		onChange: Dispatch<Value>;
	}

	type Props = PropsBase & RefAttributes<Ref>;
}

export default AnotherData;
