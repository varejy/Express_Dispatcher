import React, { FC } from "react";
import { Column, theme } from "uikit";
import { OrderFormProps } from "../../types/FormProps";
import FirstRow from "./FirstRow";
import SecondRow from "./SecondRow";

const FinancialInformation: FC<OrderFormProps> = ({ tab, form, disabled }) => (
	<Column
		gaps="5px*"
		style={{
			padding: "8px 12px",
			backgroundColor: theme.colors.background_color,
		}}
	>
		<FirstRow tab={tab} form={form} disabled={disabled} />
		<SecondRow tab={tab} form={form} disabled={disabled} />
	</Column>
);

export default FinancialInformation;
