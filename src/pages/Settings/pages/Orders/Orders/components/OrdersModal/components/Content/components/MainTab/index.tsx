import React from "react";
import { Column, TextBox, Row, MultiSelect, CheckBox, Stepper } from "uikit";
import Language from "../../../../../../../../../../../services/Language";
import TabRoot from "../TabRoot";
import LabeledField from "../../../../../../../../../../../components/LabeledField";
import { onlyCheckBoxes, completedOrderFields, locations } from "./constants";

const MainTab = ({ visible }: MainTab.PropsBase) => (
	<TabRoot hasPaddings visible={visible}>
		<Column sizes="auto" gaps="35px*" maxedWidth maxedHeight>
			<Row sizes="40% 30% 30%" gaps="16px*all">
				<LabeledField label="Название">
					<TextBox.TextBox placeholder="Название" />
				</LabeledField>
				<LabeledField label="Компания">
					<MultiSelect
						value={[1, 2]}
						all
						placeholder="Выберите компнию(-и)"
						options={[
							{ key: 1, value: 1, label: "Т-Сервис" },
							{ key: 2, value: 2, label: "Экспресс" },
						]}
						onChange={() => {}}
					/>
				</LabeledField>
				<LabeledField label="Филиал">
					<MultiSelect
						value={[1, 2]}
						placeholder="Выберите филиал(-ы)"
						all
						options={locations}
						onChange={() => {}}
					/>
				</LabeledField>
			</Row>
			<Row align="center" gaps="10px">
				<span style={{ whiteSpace: "nowrap", color: "#21333f" }}>
					Заказ считается завершенным при заполнении следующих полей:
				</span>
				<MultiSelect
					style={{ width: "100%" }}
					placeholder="Выбор поля..."
					all
					options={completedOrderFields}
				/>
			</Row>
			<Row justify="space-between">
				<Column gaps="15px*">
					{onlyCheckBoxes.map((title, index) => (
						<CheckBox key={index} label={title} />
					))}
				</Column>
				<Column gaps="10px*2">
					<Row gaps="10px*3" align="center">
						<CheckBox label="Автоматически обновлять заказы в свободном эфире через" />
						<Stepper value={60} />
						<span>секунд</span>
					</Row>
				</Column>
			</Row>
		</Column>
	</TabRoot>
);

declare namespace MainTab {
	interface PropsBase {
		value?: [];

		visible: boolean;
		language: Language;

		onChange: () => void;
	}
}

export default MainTab;
