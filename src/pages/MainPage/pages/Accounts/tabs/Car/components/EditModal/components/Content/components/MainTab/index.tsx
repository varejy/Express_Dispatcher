/* eslint-disable react-hooks/rules-of-hooks */
/* eslint-disable no-shadow */

import React, { Dispatch, RefAttributes, memo } from "react";
import { Column, MultilineTextBox, react, useRefWithSetter } from "uikit";
import Language from "../../../../../../../../../../../../services/Language";
import FieldsContainer from "../../../../../../../../../../../../components/FieldsContainer";
import MainData from "./components/MainData";
import useObjectEditor from "../../../../../../../../../../../../hooks/useObjectEditor";
import WorkData from "./components/WorkData";
import InternalController from "./Controller";
import TabRoot from "../TabRoot";

const MainTab = memo(
	react.withController<MainTab.PropsBase, MainTab.Controller>(
		({ controller, value, disabled, visible, language, onChange }) => {
			const [personDataRef, setPersonDataRef] =
				useRefWithSetter<MainData.Ref | null>(null);
			const [workDataRef, setWorkDataRef] =
				useRefWithSetter<WorkData.Ref | null>(null);

			controller.setContext({ personDataRef, workDataRef });

			const valueEditor = useObjectEditor(value, onChange);

			const personDataValue = valueEditor.usePicker([
				"carColorId",
				"carBaseTypeId",
				"carBodyTypeId",
				"carBrandId",
				"carModelId",
				"carClassId",

				"parkNumber",
				"registrationNumber",
				"vehicleIdentificationNumber",
				"manufactureYear",
				"passengerSeats",
			]);

			const workDataValue = valueEditor.usePicker([
				"taxiServiceId",
				"carParkId",
				"responsibleDispatcherId",
			]);

			const assignValue = valueEditor.useAssigner();

			const notesOnChange = valueEditor.useSetter("notes");

			return (
				<TabRoot hasPaddings visible={visible}>
					<Column
						sizes="auto!*2 1fr"
						gaps="19px*"
						maxedWidth
						maxedHeight
					>
						<FieldsContainer label="Основные данные">
							<MainData
								ref={setPersonDataRef}
								value={personDataValue}
								disabled={disabled}
								onChange={assignValue}
							/>
						</FieldsContainer>
						<FieldsContainer label="Рабочие данные">
							<WorkData
								ref={setWorkDataRef}
								value={workDataValue}
								disabled={disabled}
								language={language}
								onChange={assignValue}
							/>
						</FieldsContainer>
						<MultilineTextBox
							value={valueEditor.get("notes")}
							disabled={disabled}
							placeholder="Примичание"
							onChange={notesOnChange}
						/>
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

	interface Value extends MainData.Value, WorkData.Value {
		notes: string;
	}

	interface PropsBase {
		value: Value;

		disabled: boolean;
		visible: boolean;
		language: Language;

		onChange: Dispatch<Value>;
	}

	type Props = PropsBase & RefAttributes<Ref>;
}

export default MainTab;
