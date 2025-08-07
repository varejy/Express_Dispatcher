/* eslint-disable no-shadow */

import React, { Dispatch, RefAttributes, memo } from "react";
import { Column, Row, Select, react } from "uikit";
import { useTranslation } from "react-i18next";
import useObjectEditor from "../../../../../../../../../../../../../../../hooks/useObjectEditor";
import InternalController from "./Controller";
import LabeledField from "../../../../../../../../../../../../../../../components/LabeledField";

declare namespace AdditionalData {
	type Ref = InternalController;

	type Controller = InternalController;

	interface Value {}

	interface PropsBase {
		value: Value;
		onChange: Dispatch<Value>;
	}

	type Props = PropsBase & RefAttributes<Ref>;
}

const AdditionalDataBase = react.withController<
	AdditionalData.PropsBase,
	AdditionalData.Controller
>(({ value, onChange }) => {
	const { t } = useTranslation();

	const valueEditor = useObjectEditor(value, onChange);
	const picker = valueEditor.usePicker([]);
	const assigner = valueEditor.useAssigner();

	return (
		<Column gaps="8px*">
			<Row gaps="8px*" sizes="275.5px*">
				<LabeledField
					label={
						t(
							`mainPage.customers.clients.main.additionalData.clientGroup`,
						) || "Client group"
					}
				>
					<Select />
				</LabeledField>

				<LabeledField
					label={
						t(
							`mainPage.customers.clients.main.additionalData.mainLoyaltyProgram`,
						) || "Main loyalty program"
					}
				>
					<Select />
				</LabeledField>

				<LabeledField
					label={
						t(
							`mainPage.customers.clients.main.additionalData.additionalLoyaltyProgram`,
						) || "Additional loyalty program"
					}
				>
					<Select />
				</LabeledField>
			</Row>

			<Row gaps="8px*" sizes="275.5px*">
				<LabeledField
					label={
						t(
							`mainPage.customers.clients.main.additionalData.bonusCard`,
						) || "Bonus card"
					}
				>
					<Select />
				</LabeledField>

				<LabeledField
					label={
						t(
							`mainPage.customers.clients.main.additionalData.tariff`,
						) || "Tariff"
					}
				>
					<Select />
				</LabeledField>

				<LabeledField
					label={
						t(
							`mainPage.customers.clients.main.additionalData.vehicleClass`,
						) || "Vehicle class"
					}
				>
					<Select />
				</LabeledField>
			</Row>
		</Column>
	);
}, InternalController);

const AdditionalData = memo(AdditionalDataBase);

export default AdditionalData;
