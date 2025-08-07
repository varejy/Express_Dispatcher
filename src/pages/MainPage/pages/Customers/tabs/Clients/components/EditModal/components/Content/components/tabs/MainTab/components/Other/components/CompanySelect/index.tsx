/* eslint-disable no-shadow */

import React, { Dispatch, RefAttributes, memo, useMemo } from "react";
import { Option, Select, react } from "uikit";
import { Skeleton } from "@mui/material";
import { useTranslation } from "react-i18next";
import LabeledField from "../../../../../../../../../../../../../../../../../components/LabeledField";
import useObjectEditor from "../../../../../../../../../../../../../../../../../hooks/useObjectEditor";
import useModelSubscribe from "../../../../../../../../../../../../../../../../../hooks/useModelSubscribe";
import Company from "../../../../../../../../../../../../../../../../../services/Company";
import { useTypedSelector } from "../../../../../../../../../../../../../../../../../redux/store";
import InternalController from "./Controller";

declare namespace CompanySelect {
	type Ref = InternalController;

	type Controller = InternalController;

	interface Value {
		companyId?: number;
	}

	interface PropsBase {
		disabled: boolean;

		value: Value;
		onChange: Dispatch<Value>;
	}

	type Props = PropsBase & RefAttributes<Ref>;
}

const CompanySelectBase = react.withController<
	CompanySelect.PropsBase,
	CompanySelect.Controller
>(({ controller, disabled, value, onChange }) => {
	const { t } = useTranslation();
	const language = useTypedSelector((state) => state.language.current);
	const companies = useModelSubscribe({}, Company);

	const options = useMemo<Option<Company.Model["id"]>[]>(
		() =>
			companies?.cache.map((company) => ({
				key: company.id,
				label: company.name[language],
				value: company.id,
			})) || [],
		[companies?.cache, language],
	);

	const valueEditor = useObjectEditor(value, onChange);
	const companyId = valueEditor.useGetter("companyId");
	const setCompanyId = valueEditor.useSetter("companyId");

	const companyIdIsValid = useMemo(() => companyId != null, [companyId]);
	controller.setContext({ companyIdIsValid });

	return (
		<LabeledField
			label={
				t(`mainPage.customers.clients.main.other.company`) || "Company"
			}
		>
			{!companies ? (
				<Skeleton variant="rectangular" width={275.5} height={32} />
			) : (
				<Select
					disabled={disabled}
					value={companyId}
					onChange={(newCompanyId) => {
						setCompanyId(newCompanyId as typeof companyId);
					}}
					options={options}
					error={!companyIdIsValid}
				/>
			)}
		</LabeledField>
	);
}, InternalController);

const CompanySelect = memo(CompanySelectBase);

export default CompanySelect;
