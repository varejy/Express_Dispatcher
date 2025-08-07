import React, { FC } from "react";
import { CheckBox, Column, RadioButton, Row, Stepper } from "uikit";
import FieldsContainer from "../../../../../../../../../../../../../../../../../../../components/FieldsContainer";
import TabRoot from "../../../TabRoot";

const Content: FC<Content.Props> = () => (
	<TabRoot hasPaddings visible={true}>
		<Column gaps="25px*">
			<FieldsContainer label="Радиус">
				<Column gaps="10px*" style={{ padding: "5px" }}>
					<Row gaps="10px*" align="center">
						<CheckBox label="от" />
						<Stepper />
						<span>м/включительно</span>
					</Row>
					<Row gaps="10px*" align="center">
						<CheckBox label="до" />
						<Stepper />
						<span>м/включительно</span>
					</Row>
				</Column>
			</FieldsContainer>
			<Row justify="space-between">
				<CheckBox label="Время" />
				<Row gaps="10px*" align="center">
					<span>с</span>
					<Stepper />
					<span>до</span>
					<Stepper />
				</Row>
			</Row>
			<Column gaps="5px*">
				<RadioButton.RadioButton
					label="Поиск по радиусу"
					defaultSelected
				/>
				<Row justify="space-between" align="center">
					<RadioButton.RadioButton label="Поиск по дорогам" />
					<Row gaps="5px*" align="center">
						<Stepper />
						<span>м</span>
					</Row>
				</Row>
			</Column>
			<Column gaps="10px*">
				<CheckBox label="Учитывать приоритет" value={true} />
				<CheckBox label="Отключить штрафы" />
			</Column>
		</Column>
	</TabRoot>
);

declare namespace Content {
	interface Props {}
}

export default Content;
