import React from "react";
import { Column, Row, CheckBox, Stepper } from "uikit";
import TabRoot from "../TabRoot";
import Language from "../../../../../../../../../../../services/Language";

const PreOrdersTab = ({ visible }: PreOrdersTabTypes.PropsBase) => {
	const CheckBoxes = ({ title }: { title: string }) => (
		<Row gaps="10px*3" align="center" justify="space-between">
			<CheckBox label={title} />
			<div
				style={{
					display: "flex",
					gap: "10px",
					alignItems: "center",
				}}
			>
				<Stepper value={60} />
				<span>минут</span>
			</div>
		</Row>
	);

	return (
		<TabRoot hasPaddings visible={visible}>
			<Column
				gaps="10px*"
				maxedHeight
				style={{ maxWidth: "max-content" }}
			>
				<CheckBoxes title="Предварительный заказ становится горячим за" />
				<CheckBoxes title="Начать автоматическое распределение предварительных заказов за" />
				<CheckBoxes title="Предварительный заказ становится доступным в свободном эфире за" />
				<CheckBoxes title="Разрешить оператору назначать исполнителя на предварительный заказ за" />
				<CheckBoxes title="Уведомлять исполнителя о наличии предварительно заказа за" />
			</Column>
		</TabRoot>
	);
};

declare namespace PreOrdersTabTypes {
	interface PropsBase {
		value?: [];
		visible: boolean;
		language: Language;
		onChange: () => void;
	}
}

export default PreOrdersTab;
