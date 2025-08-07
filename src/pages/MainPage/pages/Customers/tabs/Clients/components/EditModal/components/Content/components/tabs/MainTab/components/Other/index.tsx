/* eslint-disable no-shadow */

import React, { Dispatch, RefAttributes, memo } from "react";
import { Row, react, useRefWithSetter } from "uikit";
import { useTranslation } from "react-i18next";
import styled from "styled-components";
import useObjectEditor from "../../../../../../../../../../../../../../../hooks/useObjectEditor";
import InternalController from "./Controller";
import CompanySelect from "./components/CompanySelect";
import StatusSelect from "./components/StatusSelect";
import LabeledField from "../../../../../../../../../../../../../../../components/LabeledField";

const StyledPadding = styled.div`
	padding-inline: 12px;
	padding-block: 6px;
`;

declare namespace Other {
	type Ref = InternalController;

	type Controller = InternalController;

	interface Value extends CompanySelect.Value, StatusSelect.Value {}

	interface PropsBase {
		isCompanyEditable: boolean;

		value: Value;
		onChange: Dispatch<Value>;
	}

	type Props = PropsBase & RefAttributes<Ref>;
}

const OtherBase = react.withController<Other.PropsBase, Other.Controller>(
	({ controller, isCompanyEditable: disabled, value, onChange }) => {
		const { t } = useTranslation();

		const [companySelectRef, setCompanySelectRef] =
			useRefWithSetter<CompanySelect.Ref | null>(null);
		const [statusSelectRef, setStatusSelectRef] =
			useRefWithSetter<StatusSelect.Ref | null>(null);

		controller.setContext({ companySelectRef, statusSelectRef });

		const valueEditor = useObjectEditor(value, onChange);
		const picker = valueEditor.usePicker(["companyId", "status"]);
		const assigner = valueEditor.useAssigner();

		return (
			<>
				<Row gaps="8px*" sizes="275.5px*" align="start">
					<StatusSelect
						ref={setStatusSelectRef}
						value={picker}
						onChange={assigner}
					/>

					<CompanySelect
						ref={setCompanySelectRef}
						disabled={disabled}
						value={picker}
						onChange={assigner}
					/>

					<LabeledField
						label={
							t(
								`mainPage.customers.clients.main.other.registrationCity`,
							) || "Registration city"
						}
					>
						<StyledPadding>г. Бровары</StyledPadding>
					</LabeledField>

					<LabeledField
						label={
							t(
								`mainPage.customers.clients.main.other.lastRideCity`,
							) || "Last ride city"
						}
					>
						<StyledPadding>г. Косов</StyledPadding>
					</LabeledField>
				</Row>
			</>
		);
	},
	InternalController,
);

const Other = memo(OtherBase);

export default Other;
