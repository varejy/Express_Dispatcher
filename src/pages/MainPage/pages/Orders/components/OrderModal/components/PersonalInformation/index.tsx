import React, { FC } from "react";
import { Column } from "uikit";
import FirstRow from "./FirstRow";
import SecondRow from "./SecondRow";
import ThirdRow from "./ThirdRow";
import { OrderFormProps } from "../../types/FormProps";

interface Props extends OrderFormProps {
	setTabAccept: () => void;
}

const PersonalInformation: FC<Props> = ({
	tab,
	form,
	disabled = true,
	setTabAccept,
}) => (
	<Column
		gaps="6px*"
		style={{
			padding: "8px 12px",
		}}
	>
		<FirstRow disabled={disabled} tab={tab} form={form} />
		<SecondRow
			disabled={disabled}
			tab={tab}
			form={form}
			setTabAccept={setTabAccept}
		/>
		<ThirdRow disabled={disabled} tab={tab} form={form} />
	</Column>
);

export default PersonalInformation;
