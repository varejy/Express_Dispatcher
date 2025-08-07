import React, { Dispatch, RefAttributes, memo, useCallback, useEffect, useMemo, useState } from "react";
import { MultiSelect, Row, TextBox, react } from "uikit";
import LabeledField from "../../../../../../../../../../../../../components/LabeledField";
import InternalController from "./Controller";
import useObjectEditor from "../../../../../../../../../../../../../hooks/useObjectEditor";
import useGetCompanyIdsByTaxiServiceIds from "../../../../../../../../../../../../../hooks/useGetCompanyIdsByTaxiServiceIds";
import useCompanyIdsDecoder from "../../../../../../../../../../../../../hooks/useCompanyIdsDecoder";
import getCompanies from "../../../../../../../../../../../../../redux/services/Company/getCompanies";
import { useTypedDispatch, useTypedSelector } from "../../../../../../../../../../../../../redux/store";
import Language from "../../../../../../../../../../../../../services/Language";

const NameAndCompanyDataBase = react.withController<
	NameAndCompanyData.PropsBase,
	NameAndCompanyData.Controller
>(({ controller, value, onChange, validation, language }) => {
	const dispatch = useTypedDispatch();
	const valueEditor = useObjectEditor(value, onChange);

	const nameValue = valueEditor.useGetter("name");
	const taxiServiceIdValue = valueEditor.useGetter("taxiServiceId");
	const nameValueOnChange = valueEditor.useSetter("name");
	const taxiServiceIdValueOnChange = valueEditor.useSetter("taxiServiceId");

	const { companies } = useTypedSelector((state) => state.ordersPageReducer);

	const dataArr = useTypedSelector((state) => state.messageProviderSms.data);

	const company = dataArr.filter((el) => el.taxiService.id === taxiServiceIdValue);

	const [data, setData] = useState<{ [key: string]: any }>({
		companyId: company[0]?.taxiService.company.id || 0,
		taxiServiceId: taxiServiceIdValue,
		// companyId: form.getValues().general.companyId,
		// taxiService: form.getValues().general.taxiService,
	});

	const selectOptionsWrap = useCallback(
		(item) => ({
			key: item.id,
			value: item.id,
			label: item.label,
		}),
		[],
	);

	const companiesOptions = useMemo(
		() =>
			companies.items.map((company) =>
				selectOptionsWrap({
					id: company.id,
					label: company.name[language],
				}),
			),
		[companies],
	);

	const taxiServiceOptions = useMemo(
		() =>
			companies.items
				.find((company) => data.companyId === company.id)
				?.taxiServices.map((service) =>
					selectOptionsWrap({
						id: service.id,
						label: service?.settlement[language],
					}),
				)
				.flat(),
		// eslint-disable-next-line react-hooks/exhaustive-deps
		[data.companyId, companies],
	);

	useEffect(() => {
		dispatch(getCompanies());
	}, []);

	return (
		<Row sizes="40%! 30%! 30% - 19px!" gaps="16px*all">
			<LabeledField label="Название">
				<TextBox.TextBox
					error={validation.name}
					value={nameValue}
					onChange={(e) => {
						nameValueOnChange(e);
						delete validation.name;
					}}
					placeholder="Название"
				/>
			</LabeledField>
			<LabeledField label="Компания">
				<MultiSelect
					value={[data.companyId]}
					placeholder="Компания"
					error={""}
					options={companiesOptions}
					closeOnSelect={true}
					onSelect={(value) => {
						setData({
							...data,
							companyId: value.key,
						});
					}}
				/>
			</LabeledField>
			<LabeledField label="Филиал">
				<MultiSelect
					value={[data.taxiServiceId]}
					placeholder="Филиал"
					error={validation.taxiServiceId}
					options={taxiServiceOptions}
					closeOnSelect={true}
					onSelect={(value) => {
						setData({
							...data,
							taxiServiceId: value.key,
						});
						delete validation.taxiServiceId;
						taxiServiceIdValueOnChange(value.key as number);
					}}
				/>
			</LabeledField>
		</Row>
	);
}, InternalController);

const NameAndCompanyData = memo(NameAndCompanyDataBase);

declare namespace NameAndCompanyData {
	type Ref = InternalController;

	type Controller = InternalController;

	interface Value {
		name: string;
		taxiServiceId: number;
	}

	interface PropsBase {
		value: Value;
		validation: any;
		language: Language;
		onChange: Dispatch<Value>;
	}

	type Props = PropsBase & RefAttributes<Ref>;
}

export default NameAndCompanyData;
