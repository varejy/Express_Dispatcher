import React, { FC } from "react";
import { Row } from "uikit";
import { OrderFormProps } from "../../types/FormProps";
import Left from "./Left";
import Right from "./Right";

const TopRow: FC<OrderFormProps> = ({ tab, form, disabled }) => (
	<Row
		justify="space-between"
		align="center"
		style={{
			minHeight: "32px",
			paddingBlock: "4px",
			marginInline: "12px",
		}}
	>
		<Left disabled={disabled} tab={tab} form={form} />
		<Right disabled={disabled} tab={tab} form={form} />
	</Row>
);

export default TopRow;
