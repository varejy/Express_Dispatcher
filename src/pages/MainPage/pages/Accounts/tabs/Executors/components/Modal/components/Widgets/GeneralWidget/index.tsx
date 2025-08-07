/* eslint-disable no-shadow */

import React, { useCallback, useEffect, useMemo, useState } from "react";

import styled from "styled-components";
import { Button, Column, Row, TextBox, ToggleButton, theme } from "uikit";
import { Controller } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { UseCreateFormReturn } from "../../../../../../../../../../../hooks/useCreateForm";
import { ExecutorSchema } from "../../..";
import TitledInput from "../../../../../../../components/TitledInput";
import { useTypedSelector } from "../../../../../../../../../../../redux/store";
import { SVGgeneral } from "../../../../../../../../../../../utils/generalSprite";

import Users from "../../../../../../../../../../../services/Dispatcher";

import { WalletIcon } from "../../../../../../../../../../../icons/wallet";
import { PlusIcon } from "../../../../../../../../../../../icons/plus";
import { MinusIcon } from "../../../../../../../../../../../icons/minus";
import { maxAdditionalPhoneCount } from "../../../../../../../../../../../redux/constants/Accounts/Executors";
import TitledSelect from "../../../../../../../components/TitledSelect/index";
import useModelSubscribe from "../../../../../../../../../../../hooks/useModelSubscribe";
import TitledMultiSelect from "../../../../../../../components/TitledMultiSelect";
import FieldsContainer from "../../../../../../../../../../../components/FieldsContainer";
import { StyledWordWrapper } from "../../../../../../Transport/components/Modal";

const StyledNotes = styled.textarea`
	border: 1px solid rgba(33, 51, 63, 0.15);
	border-radius: 5px;
	font-style: normal;
	font-weight: 400;
	font-size: 13px;
	line-height: 18px;
	padding: 5px 10px;
	resize: none;
	height: 100%;
`;

const StyledContainer = styled.div`
	display: grid;
	grid-template-columns: 1fr 1fr 1fr;
	column-gap: 25px;
	row-gap: 15px;
`;
interface Props {
	form: UseCreateFormReturn<ExecutorSchema>;
	validation: any;
	[key: string]: any;
}

const USER_BALANCE = 1234;

export default function GeneralWidget({ form, validation, roles }: Props) {
	const companies = useTypedSelector(
		(state) => state.ordersPageReducer.companies,
	);
	const settingsLanguage = useTypedSelector(
		(state) => state.settings.map.mapLanguage,
	);

	const [data, setData] = useState<{ [key: string]: any }>({
		companyId: form.getValues().general.companyId,
		taxiService: form.getValues().general.taxiService,
	});
	const usersDate = useModelSubscribe(
		{
			statuses: ["active"],
		},
		Users,
	);
	const users = useMemo(() => usersDate?.cache ?? [], [usersDate?.cache]);

	const selectOptionsWrap = useCallback(
		(item) => ({
			key: item.id,
			value: item.id,
			label: item.label,
		}),
		[],
	);
	const dispatcherWrap = useCallback(
		(item) => ({
			key: item.id,
			value: item.id,
			label: `${item.person?.name || item.person?.lastName || ""} ${
				item.person?.firstName || ""
			}  ${item.person?.fatherName || ""}`,
		}),
		[],
	);
	const dispatchersOptions = useMemo(
		() => users.map((item) => dispatcherWrap(item)),
		[users],
	);

	const companiesOptions = useMemo(
		() =>
			companies.items.map((company) =>
				selectOptionsWrap({
					id: company.id,
					label: company.name[settingsLanguage],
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
						label: service?.settlement[settingsLanguage],
					}),
				)
				.flat(),
		// eslint-disable-next-line react-hooks/exhaustive-deps
		[data.companyId],
	);

	const rolesOptions = useMemo(
		() =>
			roles.map((item) =>
				selectOptionsWrap({
					id: item.id,
					label: item.name,
				}),
			),
		[roles],
	);

	const { t } = useTranslation();

	const [apCount, setAPCount] = useState(
		form.getValues().general.additionalPhones.length || 1,
	);

	useEffect(() => {
		form.setValue("general.taxiService", data.taxiService);
	}, [data]);

	useEffect(() => {
		const subscriber = form.watch((data) => {
			setAPCount(
				!data.general ? 1 : data.general.additionalPhones?.length ?? 1,
			);
		});

		return () => {
			subscriber.unsubscribe();
		};
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [form.watch]);

	const [priorityStatus, setPriorityStatus] = useState(false);

	return (
		<Column gaps="15px*" style={{ padding: "17px 13px", height: "100%" }}>
			<Row align="center" justify="space-between">
				<Row justify="space-between" gaps="20px*" align="center">
					<Row gaps="8px*" align="center">
						<Button.Button
							variant="secondary"
							icon={<SVGgeneral id="sms-to-driver" size={20} />}
							onClick={() => {}}
						/>
						<Button.Button
							variant="secondary"
							icon={<SVGgeneral id="message" size={20} />}
							onClick={() => {}}
						/>
						<Button.Button
							variant="secondary"
							icon={<SVGgeneral id="phone" size={20} />}
							onClick={() => {}}
						/>
					</Row>
					<Controller
						name="status"
						control={form.control}
						render={({ field }) => (
							<ToggleButton.ToggleButton
								value={field.value}
								onChange={field.onChange}
								label="Активный"
								labelPosition="right"
							/>
						)}
					/>
				</Row>
				<Row gaps="11px*" align="center">
					<Row justify="space-between" gaps="15px*" align="center">
						<Controller
							name="executorPriority"
							control={form.control}
							render={({ field }) => (
								<div style={{ width: "104px" }}>
									<TextBox.TextBox
										disabled={!priorityStatus}
										placeholder="Приоритет"
										type="number"
										value={field.value as unknown as string}
										onChange={
											field.onChange as unknown as (
												a: string,
											) => void
										}
									/>
								</div>
							)}
						/>
						<Controller
							name="executorPriorityStatus"
							control={form.control}
							render={({ field }) => (
								<StyledWordWrapper>
									<ToggleButton.ToggleButton
										value={field.value}
										onChange={(value) => {
											field.onChange(value);
											setPriorityStatus(value);
										}}
										label="Приоритет для исп."
										labelPosition="right"
									/>
								</StyledWordWrapper>
							)}
						/>
					</Row>
					<Row
						gaps="5px*"
						align="center"
						style={{
							color: theme.colors.success,
							wordWrap: "normal",
							whiteSpace: "nowrap",
							overflow: "hidden",
							textOverflow: "ellipsis",
							fontWeight: 700,
							fontSize: "13px",
						}}
					>
						<div style={{ color: theme.colors.secondary }}>
							{t([`balance`, "Баланс"])}:
						</div>
						<WalletIcon fill="currentColor" />
						{`${USER_BALANCE.toFixed(2)} ${t([`uah`, "грн."])}`}
					</Row>
					<Button.Button text="Пополнить" variant="primary" />
				</Row>
			</Row>
			<FieldsContainer label="Персональные данные">
				<Column gaps="12px">
					<Row
						gaps="15px*"
						sizes="1fr 1fr 1fr 100px 0.7fr 0.7fr"
						wrap="wrap"
						align="flex-end"
					>
						<Controller
							name="general.surname"
							control={form.control}
							render={({ field }) => (
								<TitledInput
									title={"Фамилия"}
									placeholder="Фамилия"
									style={{
										minHeight: "32px",
										flex: "1 0 0",
									}}
									value={field.value}
									onChange={field.onChange}
								/>
							)}
						/>
						<Controller
							name="general.name"
							control={form.control}
							render={({ field }) => (
								<TitledInput
									title={"Имя"}
									placeholder="Имя"
									style={{
										minHeight: "32px",
										flex: "1 0 0",
									}}
									value={field.value}
									onChange={field.onChange}
								/>
							)}
						/>
						<Controller
							name="general.fatherName"
							control={form.control}
							render={({ field }) => (
								<TitledInput
									title={"Отчество"}
									placeholder="Отчество"
									style={{
										minHeight: "32px",
										flex: "1 0 0",
									}}
									value={field.value}
									onChange={field.onChange}
								/>
							)}
						/>
						<Controller
							name="callSign"
							control={form.control}
							render={({ field }) => (
								<TitledInput
									title={"Позывной"}
									placeholder="Позывной"
									style={{
										minHeight: "32px",
										flex: "1 0 0",
									}}
									value={field.value}
									onChange={field.onChange}
								/>
							)}
						/>
						<Controller
							name="login"
							control={form.control}
							render={({ field }) => (
								<TitledInput
									title={"Логин"}
									placeholder="Логин"
									style={{
										minHeight: "32px",
										flex: "1 0 0",
									}}
									value={field.value}
									onChange={field.onChange}
								/>
							)}
						/>
						<Controller
							name="password"
							control={form.control}
							render={({ field }) => (
								<TitledInput
									title={"Пароль"}
									placeholder="Пароль"
									style={{
										minHeight: "32px",
										flex: "1 0 0",
									}}
									value={field.value}
									onChange={field.onChange}
								/>
							)}
						/>
					</Row>
					<Row gaps="15px*" wrap="wrap" align="flex-end">
						<Controller
							name="general.phone"
							control={form.control}
							render={({ field }) => (
								<TitledInput
									title="Рабочий телефон"
									type={"number"}
									placeholder={
										t([
											`order_page.order_form.phone_number`,
											"Номер телефона",
										]) || ""
									}
									error={validation?.phone}
									value={String(field.value ?? "")}
									onChange={(value) => {
										field.onChange(value);
									}}
								/>
							)}
						/>
						{Array(apCount)
							.fill(null)
							.map((_, i) => (
								<Row key={i} gaps="8px*" align="flex-end">
									<Controller
										name={`general.additionalPhones.${i}`}
										control={form.control}
										render={({ field }) => (
											<TitledInput
												title="Дополнительные телефоны"
												type={"number"}
												placeholder={
													t([
														`order_page.order_form.additional_phone`,
														"Доп. телефон",
													]) || ""
												}
												value={String(
													field.value ?? "",
												)}
												onChange={(value) => {
													field.onChange(value);
												}}
											/>
										)}
									/>
									<Button.Button
										style={{
											width: "32px",
											height: "32px",
										}}
										icon={<MinusIcon />}
										onClick={() => {
											form.setValue(
												"general.additionalPhones",
												form
													.getValues()
													.general.additionalPhones?.filter(
														(__, i2) => i2 !== i,
													),
											);
										}}
									/>
								</Row>
							))}
						{apCount < maxAdditionalPhoneCount && (
							<Button.Button
								style={{
									width: "32px",
									height: "32px",
								}}
								icon={<PlusIcon />}
								onClick={() => {
									const ap = form.getValues(
										"general.additionalPhones",
									);

									if (!ap) {
										form.setValue(
											"general.additionalPhones",
											[""],
										);
									} else if (
										ap.length < maxAdditionalPhoneCount
									) {
										form.setValue(
											"general.additionalPhones",
											[...ap, ""],
										);
									}
								}}
							/>
						)}
					</Row>
				</Column>
			</FieldsContainer>
			<FieldsContainer label="Рабочие данные">
				<Column gaps="12px*">
					<StyledContainer>
						<Controller
							name="general.commissionsPlan"
							control={form.control}
							render={({ field }) => (
								<TitledSelect
									title="План по комиссионным"
									width="100%"
									options={[]}
									value={field.value}
									onSelect={(value) => {
										console.log(value);
									}}
								/>
							)}
						/>
						<Controller
							name="general.schedule"
							control={form.control}
							render={({ field }) => (
								<TitledSelect
									title="График работы / смена "
									width="100%"
									options={[]}
									value={field.value}
									onSelect={(value) => {
										console.log(value);
									}}
								/>
							)}
						/>
						<Controller
							name="general.crew"
							control={form.control}
							render={({ field }) => (
								<TitledSelect
									title="Группа настроек"
									width="100%"
									options={[]}
									value={field.value}
									onSelect={(value) => {
										console.log(value);
									}}
								/>
							)}
						/>
						<Controller
							name="general.roleIds"
							control={form.control}
							render={({ field }) => (
								<TitledMultiSelect
									title={"Должность"}
									width="100%"
									options={rolesOptions}
									value={field.value}
									onSelect={(value) => {
										field.onChange([
											...(field.value || []),
											value,
										]);
									}}
									onUnselect={(value) => {
										field.onChange(
											(field.value || []).filter(
												(v) => v !== value,
											),
										);
									}}
								/>
							)}
						/>
						<Controller
							name="general.responsibleDispatcher"
							control={form.control}
							render={({ field }) => (
								<TitledSelect
									title={"Ответственный сотрудник"}
									width="100%"
									options={dispatchersOptions}
									value={field.value}
									onSelect={(value) => {
										field.onChange({
											target: {
												value,
											},
										} as unknown as React.ChangeEvent<Element>);
									}}
								/>
							)}
						/>
						<Controller
							name="general.carPark"
							control={form.control}
							render={({ field }) => (
								<TitledSelect
									title="Автопарк"
									width="100%"
									options={[]}
									value={field.value}
									onSelect={(value) => {
										console.log(value);
									}}
								/>
							)}
						/>
					</StyledContainer>
					<Row gaps="25px*">
						<Controller
							name="general.companyId"
							control={form.control}
							render={({ field }) => (
								<TitledSelect
									title="Компания"
									width="100%"
									options={companiesOptions}
									value={data.companyId}
									onSelect={(value) => {
										setData({
											...data,
											companyId: value,
										});
										field.onChange({
											target: {
												value,
											},
										} as unknown as React.ChangeEvent<Element>);
									}}
								/>
							)}
						/>
						<Controller
							name="general.taxiService"
							control={form.control}
							render={({ field }) => (
								<TitledSelect
									title="Филиал"
									width="100%"
									options={taxiServiceOptions}
									value={data.taxiService}
									onSelect={(value) => {
										setData({
											...data,
											taxiService: value,
										});
										field.onChange({
											target: {
												value,
											},
										} as unknown as React.ChangeEvent<Element>);
									}}
								/>
							)}
						/>
					</Row>
				</Column>
			</FieldsContainer>
			<Controller
				name="general.notes"
				control={form.control}
				render={({ field }) => (
					<StyledNotes
						cols={40}
						value={field.value}
						onChange={field.onChange}
						placeholder="Заметки..."
					/>
				)}
			/>
		</Column>
	);
}
