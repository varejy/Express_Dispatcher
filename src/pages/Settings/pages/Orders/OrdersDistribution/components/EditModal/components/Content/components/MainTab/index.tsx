import React, { Key, useState } from "react";
import {
	Column,
	TextBox,
	Row,
	MultiSelect,
	Select,
	CheckBox,
	Stepper,
} from "uikit";
import Language from "../../../../../../../../../../../services/Language";
import TabRoot from "../TabRoot";
import LabeledField from "../../../../../../../../../../../components/LabeledField";
import { distributionOptions, checkBoxFunctions } from "./constants";
import FieldsContainer from "../../../../../../../../../../../components/FieldsContainer";

const CheckBoxContainer = ({
	title,
	content,
}: MainTab.CheckBoxesContainerPropsType) => (
	<FieldsContainer label={title}>
		<Column gaps="10px*" style={{ maxWidth: "max-content" }}>
			{content.map(({ id, textContent, time }) => {
				if (time) {
					return (
						<Row
							key={id}
							gaps="10px*"
							align="center"
							justify={
								textContent.includes(
									"Учитывать сколько времени исполнитель был без заказа за последние",
								)
									? "start"
									: "space-between"
							}
						>
							<CheckBox label={textContent} />
							<div
								style={{
									display: "flex",
									gap: "10px",
									alignItems: "center",
								}}
							>
								<Stepper value={60} />
								<span style={{ minWidth: "35px" }}>{time}</span>
							</div>
						</Row>
					);
				}
				return <CheckBox key={id} label={textContent} />;
			})}
		</Column>
	</FieldsContainer>
);

const MainTab = ({ visible }: MainTab.PropsBase) => {
	const [option, setOption] = useState<Key>();

	return (
		<TabRoot hasPaddings visible={visible}>
			<Column
				sizes="auto!*3 1fr"
				gaps="35px*"
				maxedWidth
				maxedHeight
				style={{ paddingBottom: "20px" }}
			>
				<Row sizes="40%! 30%! 30% - 19px!" gaps="16px*all">
					<LabeledField label="Название">
						<TextBox.TextBox placeholder="Название" />
					</LabeledField>
					<LabeledField label="Компания">
						<MultiSelect
							value={[1, 2]}
							all
							placeholder="Компания"
							error={""}
							options={[
								{ key: 1, value: 1, label: "Т-Сервис" },
								{ key: 2, value: 2, label: "Экспресс" },
							]}
							onChange={() => ""}
						/>
					</LabeledField>
					<LabeledField label="Филиал">
						<MultiSelect
							value={[1, 2]}
							all
							placeholder="Компания"
							error={""}
							options={[
								{ key: 1, value: 1, label: "Киев" },
								{ key: 2, value: 2, label: "Львов" },
								{ key: 3, value: 3, label: "Одесса" },
							]}
							onChange={() => {}}
						/>
					</LabeledField>
				</Row>
				<Row align="center" gaps="10px" maxedWidth>
					<LabeledField label="Режим распределения заказа:">
						<Select
							placeholder="Выбор режима..."
							options={distributionOptions}
							onChange={(key) => setOption(key)}
						/>
					</LabeledField>
				</Row>
				<Column gaps="30px*">
					{checkBoxFunctions.map((block) => (
						<CheckBoxContainer
							key={block.id}
							title={block.title}
							content={block.content}
						/>
					))}
				</Column>
			</Column>
		</TabRoot>
	);
};

declare namespace MainTab {
	interface PropsBase {
		value?: [];
		visible: boolean;
		language: Language;
		onChange: () => void;
	}
	interface CheckBoxesContainerPropsType {
		title: string;
		content: { id: number; textContent: string; time?: string }[];
	}
}

export default MainTab;
