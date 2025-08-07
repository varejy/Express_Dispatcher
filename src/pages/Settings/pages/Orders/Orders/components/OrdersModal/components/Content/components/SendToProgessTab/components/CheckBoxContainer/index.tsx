import React from "react";
import { CheckBox, Column, RadioButton, Row, Stepper } from "uikit";
import FieldsContainer from "../../../../../../../../../../../../../components/FieldsContainer";

interface CheckBoxContainerPropsType {
	label: string;
}

const CheckBoxContainer = ({ label }: CheckBoxContainerPropsType) => (
	<FieldsContainer label={label}>
		<div
			style={{
				display: "flex",
				justifyContent: "space-between",
				alignItems: "flex-end",
			}}
		>
			<Column gaps="4px*">
				<RadioButton.RadioButton label="никогда" />
				<RadioButton.RadioButton label="вручную" />
				<RadioButton.RadioButton
					label="автоматически"
					defaultSelected
				/>
			</Column>
			<Row gaps="10px*" align="center">
				<CheckBox label="Интервал:" />
				<Stepper value={30} />
				<span>секунд</span>
			</Row>
		</div>
	</FieldsContainer>
);

export default CheckBoxContainer;
