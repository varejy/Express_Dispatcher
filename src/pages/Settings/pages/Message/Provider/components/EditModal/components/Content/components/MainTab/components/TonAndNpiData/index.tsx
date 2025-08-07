import React, { Dispatch, RefAttributes, memo, useState } from "react";
import { CheckBox, Column, Row, Select, TextBox, react } from "uikit";
import tonAndNpiData from "../../mocks";
import InternalController from "./Controller";
import useObjectEditor from "../../../../../../../../../../../../../hooks/useObjectEditor";

const inputWidth = "538px";
const selectWidth = "563px";

const TonAndNpiDataBase = react.withController<
	TonAndNpiData.PropsBase,
	TonAndNpiData.Controller
>(({ controller, value, onChange, validation }) => {
	const valueEditor = useObjectEditor(value, onChange);

	const isSystemTypeValue = valueEditor.useGetter("isSystemType");
	const systemTypeValue = valueEditor.useGetter("systemType");
	const sourceAddrTonValue = valueEditor.useGetter("sourceAddrTon");
	const sourceAddrNpiValue = valueEditor.useGetter("sourceAddrNpi");
	const destAddrTonValue = valueEditor.useGetter("destAddrTon");
	const destAddrNpiValue = valueEditor.useGetter("destAddrNpi");
	const alphaNameValue = valueEditor.useGetter("alphaName");

	const isSystemTypeOnChange = valueEditor.useSetter("isSystemType");
	const systemTypeOnChange = valueEditor.useSetter("systemType");
	const sourceAddrTonOnChange = valueEditor.useSetter("sourceAddrTon");
	const sourceAddrNpiOnChange = valueEditor.useSetter("sourceAddrNpi");
	const destAddrTonOnChange = valueEditor.useSetter("destAddrTon");
	const destAddrNpiOnChange = valueEditor.useSetter("destAddrNpi");
	const alphaNameOnChange = valueEditor.useSetter("alphaName");

	return (
		<Column gaps="20px*6">
			<Row justify="space-between">
				<CheckBox
					label="Тип системы (system_type)"
					value={isSystemTypeValue}
					onChange={isSystemTypeOnChange}
				/>
				<TextBox.TextBox
					width={inputWidth}
					value={systemTypeValue}
					onChange={systemTypeOnChange}
				/>
			</Row>
			<Row justify="space-between">
				<span>TON адреса отправителя (source_addr_ton)*</span>
				<Select
					style={{ width: selectWidth }}
					options={tonAndNpiData.ton}
					value={sourceAddrTonValue}
					onChange={sourceAddrTonOnChange as any}
				/>
			</Row>
			<Row justify="space-between">
				<span>NPI адреса отправителя (source_addr_npi)*</span>
				<Select
					style={{ width: selectWidth }}
					options={tonAndNpiData.npi}
					value={sourceAddrNpiValue}
					onChange={sourceAddrNpiOnChange as any}
				/>
			</Row>
			<Row justify="space-between">
				<span>TON адреса получателя (dest_addr_ton)*</span>
				<Select
					style={{ width: selectWidth }}
					options={tonAndNpiData.ton}
					value={destAddrTonValue}
					onChange={destAddrTonOnChange as any}
				/>
			</Row>
			<Row justify="space-between">
				<span>NPI адреса получателя (dest_addr_npi)*</span>
				<Select
					style={{ width: selectWidth }}
					options={tonAndNpiData.npi}
					value={destAddrNpiValue}
					onChange={destAddrNpiOnChange as any}
				/>
			</Row>
			<Row justify="space-between">
				<span>Отправитель (альфа имя)*</span>
				<TextBox.TextBox
					width={inputWidth}
					value={alphaNameValue}
					onChange={(e) => {
						alphaNameOnChange(e);
						delete validation.alphaName;
					}}
					error={validation.alphaName}
				/>
			</Row>
		</Column>
	);
}, InternalController);

const TonAndNpiData = memo(TonAndNpiDataBase);

declare namespace TonAndNpiData {
	type Ref = InternalController;

	type Controller = InternalController;

	interface Value {
		isSystemType: boolean;
		systemType: string;
		sourceAddrTon: string;
		sourceAddrNpi: string;
		destAddrTon: string;
		destAddrNpi: string;
		alphaName: string;
	}

	interface PropsBase {
		value: Value;
		validation: any;
		onChange: Dispatch<Value>;
	}

	type Props = PropsBase & RefAttributes<Ref>;
}

export default TonAndNpiData;
