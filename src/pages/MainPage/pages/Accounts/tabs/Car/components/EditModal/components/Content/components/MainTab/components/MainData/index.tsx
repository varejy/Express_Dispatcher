/* eslint-disable no-shadow */

import React, { Dispatch, RefAttributes, memo, useMemo } from "react";
import { Column, Row, TextBox, react } from "uikit";
import LabeledField from "../../../../../../../../../../../../../../components/LabeledField";
import InternalController from "./Controller";
import useObjectEditor from "../../../../../../../../../../../../../../hooks/useObjectEditor";
import CarColorId from "./components/CarColorId";
import CarBaseTypeId from "./components/CarBaseTypeId";
import CarBodyTypeId from "./components/CarBodyTypeId";
import CarBrandId from "./components/CarBrandId";
import CarModelId from "./components/CarModelId";
import CarClassId from "./components/CarClassIId";

const MainDataBase = react.withController<
	MainData.PropsBase,
	MainData.Controller
>(({ controller, value, disabled, onChange }) => {
	const valueEditor = useObjectEditor(value, onChange);

	const taxiServiceId = valueEditor.useGetter("taxiServiceId");

	const allowedTaxiServiceIds = useMemo(
		() => (typeof taxiServiceId === "number" ? [taxiServiceId] : []),
		[taxiServiceId],
	);

	const parkNumberValue = valueEditor.useGetter("parkNumber");
	const parkNumberOnChange = valueEditor.useSetter("parkNumber");

	const registrationNumberValue = valueEditor.useGetter("registrationNumber");
	const registrationNumberOnChange =
		valueEditor.useSetter("registrationNumber");

	const vehicleIdentificationNumberValue = valueEditor.useGetter(
		"vehicleIdentificationNumber",
	);
	const vehicleIdentificationNumberOnChange = valueEditor.useSetter(
		"vehicleIdentificationNumber",
	);

	const manufactureYearValue = valueEditor.useGetter("manufactureYear");
	const manufactureYearOnChange = valueEditor.useSetter("manufactureYear");

	const passengerSeatsValue = valueEditor.useGetter("passengerSeats");
	const passengerSeatsOnChange = valueEditor.useSetter("passengerSeats");

	const carColorIdValue = valueEditor.useGetter("carColorId");
	const carColorIdOnChange = valueEditor.useSetter("carColorId");

	const carBaseTypeIdValue = valueEditor.useGetter("carBaseTypeId");
	const carBaseTypeIdOnChange = valueEditor.useSetter("carBaseTypeId");

	const carBodyTypeIdValue = valueEditor.useGetter("carBodyTypeId");
	const carBodyTypeIdOnChange = valueEditor.useSetter("carBodyTypeId");

	const carBrandIdValue = valueEditor.useGetter("carBrandId");
	const carBrandIdOnChange = valueEditor.useSetter("carBrandId");

	const carModelIdValue = valueEditor.useGetter("carModelId");
	const carModelIdOnChange = valueEditor.useSetter("carModelId");

	const carClassIdValue = valueEditor.useGetter("carClassId");
	const carClassIdOnChange = valueEditor.useSetter("carClassId");

	return (
		<Column gaps="8px*">
			<Row gaps="8px*" sizes="1fr*">
				<LabeledField label="Парковый номер">
					<TextBox.TextBox
						value={parkNumberValue}
						disabled={disabled}
						style={{
							minHeight: "32px",
							flex: "1 0 0",
						}}
						placeholder="Парковый номер"
						onChange={parkNumberOnChange}
					/>
				</LabeledField>
				<LabeledField label="Гос. номер">
					<TextBox.TextBox
						value={registrationNumberValue}
						disabled={disabled}
						style={{
							minHeight: "32px",
							flex: "1 0 0",
						}}
						placeholder="Гос. номер"
						onChange={registrationNumberOnChange}
					/>
				</LabeledField>
				<LabeledField label="Номер кузова">
					<TextBox.TextBox
						value={vehicleIdentificationNumberValue}
						disabled={disabled}
						style={{
							minHeight: "32px",
							flex: "1 0 0",
						}}
						placeholder="Номер кузова"
						onChange={vehicleIdentificationNumberOnChange}
					/>
				</LabeledField>
				<LabeledField label="Год выпуска">
					<TextBox.TextBox
						value={manufactureYearValue}
						disabled={disabled}
						style={{
							minHeight: "32px",
							flex: "1 0 0",
						}}
						placeholder="Год выпуска"
						onChange={manufactureYearOnChange}
					/>
				</LabeledField>
				<LabeledField label="Год выпуска">
					<TextBox.TextBox
						value={
							typeof passengerSeatsValue === "number"
								? passengerSeatsValue.toString()
								: ""
						}
						disabled={disabled}
						style={{
							minHeight: "32px",
							flex: "1 0 0",
						}}
						type="number"
						placeholder="Год выпуска"
						onChange={(value) =>
							passengerSeatsOnChange(parseInt(value, 10))
						}
					/>
				</LabeledField>
			</Row>
			<Row gaps="8px*" sizes="1fr*">
				<CarColorId
					value={carColorIdValue}
					disabled={disabled}
					onChange={carColorIdOnChange}
					taxiServiceIds={allowedTaxiServiceIds}
				/>
				<CarBaseTypeId
					value={carBaseTypeIdValue}
					disabled={disabled}
					onChange={carBaseTypeIdOnChange}
					taxiServiceIds={allowedTaxiServiceIds}
				/>
				<CarBodyTypeId
					value={carBodyTypeIdValue}
					disabled={disabled}
					onChange={carBodyTypeIdOnChange}
					taxiServiceIds={allowedTaxiServiceIds}
				/>
				<CarBrandId
					value={carBrandIdValue}
					disabled={disabled}
					onChange={carBrandIdOnChange}
					taxiServiceIds={allowedTaxiServiceIds}
				/>
				<CarModelId
					value={carModelIdValue}
					disabled={disabled}
					onChange={carModelIdOnChange}
					taxiServiceIds={allowedTaxiServiceIds}
				/>
				<CarClassId
					value={carClassIdValue}
					disabled={disabled}
					onChange={carClassIdOnChange}
					taxiServiceIds={allowedTaxiServiceIds}
				/>
			</Row>
		</Column>
	);
}, InternalController);

const MainData = memo(MainDataBase);

declare namespace MainData {
	type Ref = InternalController;

	type Controller = InternalController;

	interface Value {
		carColorId?: number;
		carBaseTypeId?: number;
		carBodyTypeId?: number;
		carBrandId?: number;
		carModelId?: number;
		carClassId?: number;
		taxiServiceId?: number;

		parkNumber: string;
		registrationNumber: string;
		vehicleIdentificationNumber: string;
		manufactureYear: string;
		passengerSeats?: number;
	}

	interface PropsBase {
		value: Value;

		disabled: boolean;

		onChange: Dispatch<Value>;
	}

	type Props = PropsBase & RefAttributes<Ref>;
}

export default MainData;
