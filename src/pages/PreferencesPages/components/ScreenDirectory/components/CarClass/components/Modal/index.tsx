/* eslint-disable no-shadow */

import React, { useCallback, useEffect, useMemo, useState } from "react";
import styled from "styled-components";
import { Column, Row, MultiSelect, CheckBox } from "uikit";
import { uniq } from "lodash";
import { useTypedSelector } from "../../../../../../../../redux/store";
import RowTitledTextBox from "../../../components/TitledTextBox";
import EditModalBase from "../../../../../../../../components/EditModal";
import Header from "./components/Header";

const Root = styled(Column)`
	width: 1200px;
	height: 700px;
	border-radius: 5px;
	overflow: hidden;
`;

const Content = styled(Column)`
	padding: 16px 20px 50px;
`;

const Fields = styled.div`
	padding: 24px 0;
	display: flex;
	flex-direction: column;
	gap: 24px;
	z-index: 99999;
`;

const StyledLabel = styled.div`
	font-weight: 500;
	font-size: 12px;
	line-height: 14px;
	color: #21333f;
`;

const TitledSelect = ({
	title,
	value,
	onSelect,
	onUnselect,
	options,
	error,
}) => (
	<Column gaps="8px" style={{ width: "100%" }}>
		<StyledLabel>{title}</StyledLabel>
		<MultiSelect
			error={error}
			value={value}
			options={options}
			onUnselect={(option) => onUnselect(option?.value)}
			onSelect={(option) => {
				onSelect(option?.value);
			}}
		/>
	</Column>
);

const ColorsModal = ({
	onCancel,
	onSave,
	data: dataProps,
	companyIds,
	taxiServices,
}) => {
	const companies = useTypedSelector(
		(state) => state.ordersPageReducer.companies,
	);
	const [data, setData] = useState(
		dataProps !== true
			? {
					...dataProps,
					fields: {
						en: dataProps.name.en,
						ru: dataProps.name.ru,
						uk: dataProps.name.uk,
					},
					companyIds: uniq(
						dataProps?.taxiServiceToCarClasses.map(
							(item) => item.taxiService.company.id,
						),
					),
					active: dataProps?.active,
					default: dataProps?.default,
					taxiServices: dataProps?.taxiServiceToCarClasses.map(
						(item) => item.taxiService.id,
					),
			  }
			: {
					fields: {
						en: "",

						ru: "",

						uk: "",
					},
					default: false,
					active: true,
					companyIds,
					taxiServices,
			  },
	);
	const [errors, setErrors] = useState({
		en: false,
		ru: false,
		uk: false,
		companyIds: false,
		taxiServices: false,
	});
	const companyWrap = useCallback(
		(company) => ({
			key: company?.id,
			value: company?.id,
			label: company?.name?.ru,
		}),
		// eslint-disable-next-line react-hooks/exhaustive-deps
		[companies],
	);

	const companiesOptions = useMemo(
		() => companies.items.map((company) => companyWrap(company)),
		[companyWrap, companies],
	);
	const taxiServiceWrap = useCallback(
		(service) => ({
			key: service?.id,
			value: service?.id,
			label: service?.settlement?.ru,
		}),
		// eslint-disable-next-line react-hooks/exhaustive-deps
		[companies],
	);
	const taxiServiceOptions = useMemo(
		() =>
			data.companyIds
				.map((item) =>
					companies.items
						.find((company) => item === company.id)
						?.taxiServices.map((service) =>
							taxiServiceWrap(service),
						),
				)
				.flat(),
		// eslint-disable-next-line react-hooks/exhaustive-deps
		[data.companyIds],
	);

	const taxiServiceIds = data.taxiServices;

	useEffect(() => {
		setData({ ...data, taxiServices: taxiServiceIds });
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [taxiServiceIds]);
	return (
		<EditModalBase
			onCancel={onCancel}
			onSave={() => {
				const {
					fields: { en, ru, uk },
					companyIds,
					taxiServices,
				} = data;
				const nameFieldsError = [en, ru, uk].every(
					(item) => !item.length,
				);
				setErrors({
					...errors,
					en: nameFieldsError,
					ru: nameFieldsError,
					uk: nameFieldsError,
					companyIds: !companyIds.length,
					taxiServices: !taxiServices.length,
				});
				if (
					!nameFieldsError &&
					taxiServices.length &&
					companyIds.length
				)
					onSave(data);
			}}
			footer={
				<Row align="center" gaps="20px*">
					<CheckBox
						label="Активный"
						value={data.active}
						onChange={(value) =>
							setData({ ...data, active: value })
						}
					/>
					<CheckBox
						label="По умолчанию"
						value={data.default}
						onChange={(value) =>
							setData({ ...data, default: value })
						}
					/>
				</Row>
			}
		>
			<Root sizes="auto 1fr auto">
				<Header title="Добавить класс" />
				<Content>
					<Fields>
						<Row gaps="22px" justify={"space-between"}>
							<TitledSelect
								error={errors.companyIds}
								title="Компания"
								options={companiesOptions}
								value={data.companyIds}
								onUnselect={(value) => {
									const services = companies.items
										.find((company) => value === company.id)
										?.taxiServices.map((item) => item.id);

									setData({
										...data,
										companyIds: data.companyIds.filter(
											(v) => v !== value,
										),
										taxiServices: data.taxiServices.filter(
											(item) => !services.includes(item),
										),
									});
								}}
								onSelect={(value) =>
									setData({
										...data,
										companyIds: [...data.companyIds, value],
									})
								}
							/>
							<TitledSelect
								error={errors.taxiServices}
								title="Филиал"
								options={taxiServiceOptions}
								value={taxiServiceIds}
								onUnselect={(value) => {
									setData({
										...data,
										taxiServices: taxiServiceIds.filter(
											(v) => v !== value,
										),
									});
								}}
								onSelect={(value) => {
									setData({
										...data,
										taxiServices: [
											...taxiServiceIds,
											value,
										],
									});
								}}
							/>
						</Row>
						<Column gaps="22px*">
							<RowTitledTextBox
								title="Ру"
								error={errors.ru}
								value={data?.fields?.ru}
								placeholder={"Напишите название класса"}
								onChange={(title) =>
									setData({
										...data,
										fields: {
											...data.fields,
											ru: title,
										},
									})
								}
							/>
							<RowTitledTextBox
								title="Ук"
								error={errors.uk}
								value={data?.fields?.uk}
								placeholder={"Напишите название класса"}
								onChange={(title) =>
									setData({
										...data,
										fields: {
											...data.fields,
											uk: title,
										},
									})
								}
							/>
							<RowTitledTextBox
								title="En"
								error={errors.en}
								value={data?.fields?.en}
								placeholder={"Напишите название класса"}
								onChange={(title) =>
									setData({
										...data,
										fields: {
											...data.fields,
											en: title,
										},
									})
								}
							/>
						</Column>
					</Fields>
				</Content>
			</Root>
		</EditModalBase>
	);
};

export default ColorsModal;
