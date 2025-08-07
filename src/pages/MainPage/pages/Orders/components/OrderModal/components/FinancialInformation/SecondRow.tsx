import React, { FC } from "react";
import { Row } from "uikit";
import { OrderFormProps } from "../../types/FormProps";
import LeftPart from "./LeftPart";
import RightPart from "./RightPart";

const SecondRow: FC<OrderFormProps> = ({ tab, form, disabled }) => (
	<Row
		// justify="space-between"
		align="center"
		wrap="wrap"
	>
		<LeftPart tab={tab} form={form} disabled={disabled} />
		<RightPart tab={tab} form={form} disabled={disabled} />
	</Row>
);

export default SecondRow;
