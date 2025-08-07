/* eslint-disable no-shadow */

import React, { Dispatch, RefAttributes, useCallback, useMemo } from "react";
import { Column, MultilineTextBox, react, useRefWithSetter } from "uikit";
import { useTranslation } from "react-i18next";
import Language from "../../../../../../../../../../../../../services/Language";
import FieldsContainer from "../../../../../../../../../../../../../components/FieldsContainer";
import PersonData from "./components/PersonalData";
import useObjectEditor from "../../../../../../../../../../../../../hooks/useObjectEditor";
import InternalController from "./Controller";
import TabRoot from "../../TabRoot";
import AdditionalData from "./components/AdditionalData";
import Other from "./components/Other";
import TopRow from "./components/TopRow";

declare namespace MainTab {
	type Ref = InternalController | null;

	type Controller = InternalController;

	interface Value extends PersonData.Value, Other.Value {
		id?: number;

		notes: string;
	}

	interface PropsBase {
		visible: boolean;

		value: Value;
		onChange: Dispatch<Value>;
	}

	type Props = PropsBase & RefAttributes<Ref>;
}

const MainTab = react.withController<MainTab.PropsBase, MainTab.Controller>(
	({ controller, value, visible, onChange }) => {
		const { t } = useTranslation();

		const [personDataRef, setPersonDataRef] =
			useRefWithSetter<PersonData.Ref | null>(null);
		const [additionalDataRef, setAdditionalDataRef] =
			useRefWithSetter<AdditionalData.Ref | null>(null);
		const [otherRef, setOtherRef] = useRefWithSetter<Other.Ref | null>(
			null,
		);

		controller.setContext({
			personDataRef,
			additionalDataRef,
			otherRef,
		});

		const valueEditor = useObjectEditor(value, onChange);
		const picker = valueEditor.usePicker([
			"companyId",
			"status",

			"name",
			"surname",
			"fatherName",

			"email",
			"phones",

			"gender",
			"birthday",
		]);
		const assigner = valueEditor.useAssigner();

		const notesOnChange = useCallback(
			(notesValue: string) => {
				valueEditor.set("notes", notesValue);
			},
			[valueEditor],
		);

		return (
			<TabRoot hasPaddings visible={visible}>
				<Column sizes="auto!*" gaps="19px*" maxedWidth maxedHeight>
					<TopRow value={valueEditor.value} />

					<FieldsContainer
						label={
							t(
								`mainPage.customers.clients.main.personalData.title`,
							) || "Personal information"
						}
					>
						<PersonData
							ref={setPersonDataRef}
							value={picker}
							onChange={assigner}
						/>
					</FieldsContainer>

					<FieldsContainer
						label={
							t(
								`mainPage.customers.clients.main.additionalData.title`,
							) || "Additional information"
						}
					>
						<AdditionalData
							ref={setAdditionalDataRef}
							value={picker}
							onChange={assigner}
						/>
					</FieldsContainer>

					<FieldsContainer
						label={
							t(`mainPage.customers.clients.main.other.title`) ||
							"Other"
						}
					>
						<Other
							ref={setOtherRef}
							isCompanyEditable={valueEditor.get("id") != null}
							value={picker}
							onChange={assigner}
						/>
					</FieldsContainer>

					<MultilineTextBox
						value={valueEditor.get("notes")}
						placeholder={t(`notes`) || "Notes"}
						onChange={notesOnChange}
						style={{
							height: "128px",
						}}
					/>
				</Column>
			</TabRoot>
		);
	},
	InternalController,
);

export default MainTab;
