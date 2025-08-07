import React, { useCallback, useEffect, useMemo, useState } from "react";

import styled from "styled-components";
import { Button, CheckBoxWithContent, Column, Row } from "uikit";
import { Controller } from "react-hook-form";
import { uniqBy } from "lodash";
import { UseCreateFormReturn } from "../../../../../../../../../../../hooks/useCreateForm";
import { ExecutorSchema, StyledWordWrapper } from "../../..";
import { useTypedSelector } from "../../../../../../../../../../../redux/store";
import { SVGgeneral } from "../../../../../../../../../../../utils/generalSprite";
import ListSelectModal from "../../../../../../../../../../../components/ListSelectModal";

const StyledContainer = styled.div`
	display: grid;
	/* grid-template-columns: repeat(auto-fit, minmax(208px, 1fr)); */
	grid-template-columns: 1fr 1fr 1fr 1fr;
	column-gap: 25px;
	row-gap: 15px;
`;

const StyledSection = styled(Column)<{ [key: string]: any }>`
	border: 1px solid rgb(235, 235, 235);
	border-radius: 4px;
	padding: ${(props) => (props.largePaddings ? "24.50px 16px" : "19px 16px")};
	position: relative;

	.title {
		font-weight: 800;
		font-size: 12px;
		line-height: 18px;
		color: #21333f;
		position: absolute;
		top: -9px;
		background: #ffffff;
		padding: 0px 5px;
	}
`;

const ORDERS_OPTIONS = [
	{ name: "Телефон", id: 1 },
	{ name: "Приложение", id: 2 },
	{ name: "Сайт", id: 3 },
];

const PERMISSIONS = [
	{ label: "Оплата комиссионных через платежную систему", id: 1 },
	{ label: "Прием платежей от клиентов на личную карту / счет", id: 2 },
];

const PAYMENTS = [
	{ label: "Нал", id: 1 },
	{ label: "Безнал", id: 2 },
	{ label: "Оплата картой", id: 3 },
	{ label: "Бонусные", id: 4 },
	{ label: "Агентские", id: 5 },
];

interface Option {
	key: number;
	value: number;
	name: string;
}

interface IPartnersOptions {
	label: string;
	id: number;
	options?: Option[];
}

interface Props {
	form: UseCreateFormReturn<ExecutorSchema>;
	validation: any;
	[key: string]: any;
}
export default function OptionsWidget({ form }: Props) {
	const { services } = useTypedSelector(
		(state) => state.preferencesReducer.services,
	);
	const filteredServices = services.filter(
		(item) => item.availableForExecutor,
	);

	const [listModalVisible, setListModalVisible] = useState<boolean | number>(
		false,
	);

	const companies = useTypedSelector(
		(state) => state.ordersPageReducer.companies,
	);
	const [partnersOrdersOptions, setPartnersOrdersOptions] = useState<
		IPartnersOptions[]
	>([
		{ label: "Свои", id: 1 },
		{ label: "Компании", id: 2, options: [] },
		{ label: "Филиалы", id: 3, options: [] },
		{ label: "Сервер обмена", id: 4, options: [] },
	]);
	const [data, setData] = useState<{ [key: string]: any }>({
		companyIds: [],
		taxiServices: [],
	});
	const companyWrap = useCallback(
		(company) => ({
			key: company?.id,
			value: company?.id,
			name: company?.name?.ru,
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
			name: service?.settlement?.ru,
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

	useEffect(() => {
		setPartnersOrdersOptions(
			uniqBy(
				[
					...partnersOrdersOptions,
					{ ...partnersOrdersOptions[1], options: companiesOptions },
					{
						...partnersOrdersOptions[2],
						options: taxiServiceOptions,
					},
				],
				"id",
			),
		);
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [taxiServiceOptions, companiesOptions]);

	console.log(partnersOrdersOptions, "TEST");

	const taxiServiceIds = data.taxiServices;

	useEffect(() => {
		setData({ ...data, taxiServices: taxiServiceIds });
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [taxiServiceIds]);

	return (
		<Column gaps="23px*" style={{ padding: "26px 13px", height: "100%" }}>
			<StyledSection largePaddings>
				<div className="title">Доступные услуги</div>
				<Controller
					name="options.services"
					control={form.control}
					render={({ field }) => (
						<StyledContainer>
							{filteredServices.map((item, i) => (
								<CheckBoxWithContent
									key={i}
									style={{ width: "fit-content" }}
									gap="10px"
									value={field.value?.includes(item.id)}
									onChange={() => {
										field.value?.includes(item.id)
											? field.onChange(
													field.value.filter(
														(selected) =>
															selected !==
															item.id,
													),
											  )
											: field.onChange([
													...(field.value || []),
													item.id,
											  ]);
									}}
								>
									<StyledWordWrapper>
										<span>{item.name.ru}</span>
									</StyledWordWrapper>
								</CheckBoxWithContent>
							))}
						</StyledContainer>
					)}
				/>
			</StyledSection>
			<StyledSection largePaddings>
				<div className="title">Доступность заказов по оплате</div>
				<Controller
					name="options.availabilityPayments"
					control={form.control}
					render={({ field }) => (
						<StyledContainer
							style={{
								gridTemplateColumns: "1fr 1fr 1fr 1fr 1fr",
							}}
						>
							{PAYMENTS.map((item, i) => (
								<CheckBoxWithContent
									key={i}
									style={{ width: "fit-content" }}
									gap="10px"
									value={field.value?.includes(item.id)}
									onChange={() => {
										field.value?.includes(item.id)
											? field.onChange(
													field.value.filter(
														(selected) =>
															selected !==
															item.id,
													),
											  )
											: field.onChange([
													...(field.value || []),
													item.id,
											  ]);
									}}
								>
									<StyledWordWrapper>
										<span>{item.label}</span>
									</StyledWordWrapper>
								</CheckBoxWithContent>
							))}
						</StyledContainer>
					)}
				/>
			</StyledSection>
			<StyledSection largePaddings>
				<div className="title">Доступность заказов по источникам</div>
				<Controller
					name="options.ordersAccesses"
					control={form.control}
					render={({ field }) => (
						<StyledContainer>
							{ORDERS_OPTIONS.map((item, i) => (
								<CheckBoxWithContent
									key={i}
									style={{ width: "fit-content" }}
									gap="10px"
									value={field.value?.includes(item.id)}
									onChange={() => {
										field.value?.includes(item.id)
											? field.onChange(
													field.value.filter(
														(selected) =>
															selected !==
															item.id,
													),
											  )
											: field.onChange([
													...(field.value || []),
													item.id,
											  ]);
									}}
								>
									<StyledWordWrapper>
										<span>{item.name}</span>
									</StyledWordWrapper>
								</CheckBoxWithContent>
							))}
						</StyledContainer>
					)}
				/>
			</StyledSection>
			<StyledSection>
				<div className="title">Доступность партнерских заказов</div>
				<Controller
					name="options.availabilityPartnersOrders"
					control={form.control}
					render={({ field }) => (
						<StyledContainer>
							{partnersOrdersOptions.map((item, i) =>
								!item?.options ? (
									<Row key={i} align="center">
										<CheckBoxWithContent
											style={{ width: "fit-content" }}
											gap="10px"
											value={field.value?.includes(
												item.id,
											)}
											onChange={() => {
												field.value?.includes(item.id)
													? field.onChange(
															field.value.filter(
																(selected) =>
																	selected !==
																	item.id,
															),
													  )
													: field.onChange([
															...(field.value ||
																[]),
															item.id,
													  ]);
											}}
										>
											<StyledWordWrapper>
												<span>{item.label}</span>
											</StyledWordWrapper>
										</CheckBoxWithContent>
									</Row>
								) : (
									<Row key={i} gaps="8px*" align="center">
										<CheckBoxWithContent
											gap="10px"
											style={{ width: "fit-content" }}
											value={field.value?.includes(
												item.id,
											)}
											onChange={() => {
												field.value?.includes(item.id)
													? field.onChange(
															field.value.filter(
																(selected) =>
																	selected !==
																	item.id,
															),
													  )
													: field.onChange([
															...(field.value ||
																[]),
															item.id,
													  ]);
											}}
										>
											<StyledWordWrapper>
												<span>{item.label}</span>
											</StyledWordWrapper>
										</CheckBoxWithContent>
										<Button.Button
											variant="secondary"
											icon={
												<SVGgeneral
													id="services"
													size={20}
												/>
											}
											onClick={() =>
												setListModalVisible(item.id)
											}
										/>
										{item.id === listModalVisible && (
											<ListSelectModal
												title={
													item.id ===
														listModalVisible &&
													item.label
												}
												value={field.value}
												options={
													item.id === listModalVisible
														? item.options
														: []
												}
												onSubmit={(value) => {
													field.onChange({
														target: {
															value,
														},
													} as unknown as React.ChangeEvent<Element>);
													setListModalVisible(false);
												}}
												onClose={() =>
													setListModalVisible(false)
												}
											/>
										)}
									</Row>
								),
							)}
						</StyledContainer>
					)}
				/>
			</StyledSection>
			<StyledSection>
				<div className="title">Разрешения</div>
				<Controller
					name="options.permissions"
					control={form.control}
					render={({ field }) => (
						<Column gaps="8px">
							{PERMISSIONS.map((item, i) => (
								<CheckBoxWithContent
									style={{ width: "fit-content" }}
									key={i}
									gap="10px"
									value={field.value?.includes(item.id)}
									onChange={() => {
										field.value?.includes(item.id)
											? field.onChange(
													field.value.filter(
														(selected) =>
															selected !==
															item.id,
													),
											  )
											: field.onChange([
													...(field.value || []),
													item.id,
											  ]);
									}}
								>
									<StyledWordWrapper>
										<span>{item.label}</span>
									</StyledWordWrapper>
								</CheckBoxWithContent>
							))}
						</Column>
					)}
				/>
			</StyledSection>
		</Column>
	);
}
