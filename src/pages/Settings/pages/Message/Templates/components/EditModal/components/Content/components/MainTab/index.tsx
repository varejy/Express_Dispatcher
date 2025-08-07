/* eslint-disable react-hooks/rules-of-hooks */
/* eslint-disable no-shadow */

import React, {
	Dispatch,
	RefAttributes,
	memo,
	useCallback,
	useMemo,
} from "react";
import { Column, MultilineTextBox, TextBox, RadioButton, react, useRefWithSetter, Row, CheckBox, Select, Stepper, MultiSelect } from "uikit";
import Language from "../../../../../../../../../../../services/Language";
import PersonData from "./components/PersonData";
import useObjectEditor from "../../../../../../../../../../../hooks/useObjectEditor";
import WorkData from "./components/WorkData";
import InternalController from "./Controller";
import TabRoot from "../TabRoot";
import LabeledField from "../../../../../../../../../../../components/LabeledField";
import { useTypedSelector } from "../../../../../../../../../../../redux/store";

const symbolsCount = 13;
const smsCount = 1;

const MainTab = memo(
	react.withController<MainTab.PropsBase, MainTab.Controller>(
		({ controller, value, visible, language, onChange }) => {
			const [personDataRef, setPersonDataRef] =
				useRefWithSetter<PersonData.Ref | null>(null);
			const [workDataRef, setWorkDataRef] =
				useRefWithSetter<WorkData.Ref | null>(null);

			controller.setContext({ personDataRef, workDataRef });

			const valueEditor = useObjectEditor(value, onChange);
			const globalLang = useTypedSelector((state) => state.language.current);
			const personDataValue = valueEditor.usePicker([
				"firstName",
				"lastName",
				"fatherName",
				"login",
				"password",
				"phones",
				"email",
			]);

			const workDataValue = valueEditor.usePicker([
				"roleId",
				"companyIds",
				"taxiServiceIds",
				"defaultTaxiServiceId",
				"alias",
				"status",
			]);

			const assignValue = valueEditor.useAssigner();

			const notesOnChange = valueEditor.useSetter("notes");

			return (
				<TabRoot hasPaddings visible={visible}>
					<Column
						sizes="auto!*3 1fr"
						gaps="19px"
						maxedWidth
						maxedHeight
					>
						<Row sizes="40%! 30%! 30% - 19px!" gaps="16px*all">
							<LabeledField label="Название">
								<TextBox.TextBox placeholder="Название" />
							</LabeledField>
							<LabeledField label="Компания">
								<MultiSelect
									value={[1]}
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
									value={[1, 3]}
									all
									placeholder="Компания"
									error={""}
									options={[
										{ key: 1, value: 1, label: "Киев" },
										{ key: 2, value: 2, label: "Львов" },
										{ key: 3, value: 3, label: "Одесса" },
									]}
									onChange={() => ""}
								/>
							</LabeledField>
						</Row>
						<Column sizes="200px! auto!" gaps="15px" align="flex-end">
							<LabeledField label="Текст шаблона">
								<MultilineTextBox
									value={valueEditor.get("notes")}
									placeholder="Сообщения"
									onChange={notesOnChange}
								/>
							</LabeledField>
							<span style={{ fontSize: 11, color: "#647079" }}>
								Количество символов: {symbolsCount} / Количество частей СМС: {smsCount}
							</span>
						</Column>
						<Column gaps="16px*all">
							<CheckBox label="Запрещена автоматическая отправка для предварительного заказа" />
							<CheckBox label="Запрещена автоматическая отправка для онлайн-заказа" />
							<Row align="center" gaps="10px*all">
								<CheckBox label="Задержка автоматической отправки" />
								<Stepper value={300} />
								<span>секунд</span>
							</Row>
							<div style={{ marginLeft: 25 }}>
								<CheckBox label="Не распространяется на изменения заказа" />
							</div>
							<CheckBox label="Автоматическая отправка изменений по заказу" />
						</Column>
						<br />
					</Column>
				</TabRoot>
			);
		},
		InternalController,
	),
);

declare namespace MainTab {
	type Ref = InternalController | null;

	type Controller = InternalController;

	interface Value extends PersonData.Value, WorkData.Value {
		notes: string;
	}

	interface PropsBase {
		value: Value;

		visible: boolean;
		language: Language;

		onChange: Dispatch<Value>;
	}

	type Props = PropsBase & RefAttributes<Ref>;
}

export default MainTab;
