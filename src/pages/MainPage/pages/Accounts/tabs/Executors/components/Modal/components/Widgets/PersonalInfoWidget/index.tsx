import React, { useState } from "react";

import styled from "styled-components";
import {
	Button,
	CheckBoxWithContent,
	Column,
	DatePicker,
	Row,
	TextBox,
} from "uikit";
import { Controller } from "react-hook-form";
import { UseCreateFormReturn } from "../../../../../../../../../../../hooks/useCreateForm";
import { ExecutorSchema, StyledWordWrapper } from "../../..";
import { useTypedSelector } from "../../../../../../../../../../../redux/store";
import TitledInput from "../../../../../../../components/TitledInput";
import TitledDatePicker from "../../../../../../../components/TitledDatePicker";
import LabeledField from "../../../../../../../../../../../components/LabeledField";
import FieldsContainer from "../../../../../../../../../../../components/FieldsContainer";

interface Props {
	form: UseCreateFormReturn<ExecutorSchema>;
	validation: any;
	[key: string]: any;
}
export default function PersonalInfoWidget({ form }: Props) {
	const [filesModal, setVisibleFilesModal] = useState(false);
	return (
		<Column
			gaps="23px*"
			style={{
				padding: "26px 13px",
				height: "100%",
			}}
		>
			<FieldsContainer label="Паспортные данные">
				<Column gaps="8px*">
					<Row gaps="8px*" sizes="100px 1fr 1fr">
						<Controller
							name="personalInfo.passport.series"
							control={form.control}
							render={({ field }) => (
								<TitledInput
									title={"Серия"}
									placeholder="Серия"
									maxLength={2}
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
							name="personalInfo.passport.number"
							control={form.control}
							render={({ field }) => (
								<TitledInput
									title={"Номер"}
									maxLength={9}
									placeholder="Номер"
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
							name="personalInfo.passport.issuedBy"
							control={form.control}
							render={({ field }) => (
								<TitledInput
									title={"Кем выдан"}
									placeholder="Кем выдан"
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
					<Row gaps="8px*" sizes="128px 128px 1fr">
						<Controller
							name="personalInfo.passport.issuedAt"
							control={form.control}
							render={({ field }) => (
								<TitledDatePicker
									title={"Дата выдачи"}
									value={field.value}
									onChange={field.onChange}
								/>
							)}
						/>

						<Controller
							name="personalInfo.passport.birthDay"
							control={form.control}
							render={({ field }) => (
								<TitledDatePicker
									title={"Дата рождения"}
									value={field.value}
									onChange={field.onChange}
								/>
							)}
						/>

						<Controller
							name="personalInfo.passport.INN"
							control={form.control}
							render={({ field }) => (
								<TitledInput
									title={"ИНН"}
									placeholder="ИНН"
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
					<Row align="end" gaps="8px*" sizes="1fr* 140px">
						<Controller
							name="personalInfo.passport.birthPlace"
							control={form.control}
							render={({ field }) => (
								<TitledInput
									title={"Адрес прописки"}
									placeholder="Адрес прописки"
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
							name="personalInfo.passport.residencePlace"
							control={form.control}
							render={({ field }) => (
								<TitledInput
									title={"Адрес проживания"}
									placeholder="Адрес проживания"
									style={{
										minHeight: "32px",
										flex: "1 0 0",
									}}
									value={field.value}
									onChange={field.onChange}
								/>
							)}
						/>
						<Button.Button text="Фото" onClick={() => {}} />
					</Row>
				</Column>
			</FieldsContainer>
			<FieldsContainer label="Права">
				<Column gaps="8px*">
					<Row
						gaps="8px*"
						sizes="100px 1fr 100px 128px 100px 140px"
						align="end"
					>
						<Controller
							name="personalInfo.driverLicense.series"
							control={form.control}
							render={({ field }) => (
								<TitledInput
									title={"Серия"}
									placeholder="Серия"
									maxLength={2}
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
							name="personalInfo.driverLicense.number"
							control={form.control}
							render={({ field }) => (
								<TitledInput
									title={"Номер"}
									placeholder="Номер"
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
							name="personalInfo.driverLicense.category"
							control={form.control}
							render={({ field }) => (
								<TitledInput
									title={"Категория"}
									placeholder="Категория"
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
							name="personalInfo.driverLicense.issuedAt"
							control={form.control}
							render={({ field }) => (
								<TitledDatePicker
									title={"Дата выдачи"}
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
							name="personalInfo.driverLicense.generalDrivingExperience"
							control={form.control}
							render={({ field }) => (
								<TitledInput
									title={"Общий водительский стаж"}
									type={"number"}
									style={{
										minHeight: "32px",
										flex: "1 0 0",
									}}
									value={field.value}
									onChange={(value) => {
										if (+value >= 0 && +value <= 70)
											field.onChange(value);
									}}
								/>
							)}
						/>
						<Button.Button text="Фото" onClick={() => {}} />
					</Row>
				</Column>
			</FieldsContainer>
			<FieldsContainer label="Банковская карта">
				<Column gaps="8px*">
					<Row gaps="8px*" sizes="2fr 128px 1fr">
						<Controller
							name="personalInfo.bankCard.number"
							control={form.control}
							render={({ field }) => (
								<TitledInput
									title={"Номер карты"}
									placeholder="Номер карты"
									minLength={14}
									maxLength={14}
									type={"number"}
									width="100%"
									value={field.value}
									onChange={field.onChange}
								/>
							)}
						/>
						<Controller
							name="personalInfo.bankCard.issuedAt"
							control={form.control}
							render={({ field }) => (
								<TitledDatePicker
									title={"Срок действия"}
									width="100%"
									value={field.value}
									onChange={field.onChange}
								/>
							)}
						/>
						<Controller
							name="personalInfo.bankCard.notes"
							control={form.control}
							render={({ field }) => (
								<TitledInput
									title={"Заметки"}
									placeholder="Заметки"
									width="100%"
									value={field.value}
									onChange={field.onChange}
								/>
							)}
						/>
					</Row>
				</Column>
			</FieldsContainer>
			<FieldsContainer label="ФОП">
				<Column gaps="8px*">
					<Row gaps="8px*" sizes="100px 1fr 128px">
						<Controller
							name="personalInfo.individualProprietor.series"
							control={form.control}
							render={({ field }) => (
								<TitledInput
									title={"Серия"}
									placeholder="Серия"
									width="100%"
									value={field.value}
									onChange={field.onChange}
								/>
							)}
						/>
						<Controller
							name="personalInfo.individualProprietor.number"
							control={form.control}
							render={({ field }) => (
								<TitledInput
									title={"Номер свидетельства"}
									placeholder="Номер свидетельства"
									type={"number"}
									width="100%"
									value={field.value}
									onChange={field.onChange}
								/>
							)}
						/>
						<Controller
							name="personalInfo.individualProprietor.issuedAt"
							control={form.control}
							render={({ field }) => (
								<TitledDatePicker
									title={"Дата регистрации"}
									width="100%"
									value={field.value}
									onChange={field.onChange}
								/>
							)}
						/>
					</Row>
					<Row gaps="8px*" sizes="1fr 3fr 140px" align="end">
						<Controller
							name="personalInfo.individualProprietor.identificationNumber"
							control={form.control}
							render={({ field }) => (
								<TitledInput
									title={"ЕДРПОУ"}
									placeholder="ЕДРПОУ"
									type={"number"}
									width="100%"
									value={field.value}
									onChange={field.onChange}
								/>
							)}
						/>
						<Controller
							name="personalInfo.individualProprietor.IBAN"
							control={form.control}
							render={({ field }) => (
								<TitledInput
									title={"Счет IBAN"}
									placeholder="Счет IBAN"
									type={"number"}
									width="100%"
									value={field.value}
									onChange={field.onChange}
								/>
							)}
						/>
						<Button.Button text="Фото" onClick={() => {}} />
					</Row>
				</Column>
			</FieldsContainer>
		</Column>
	);
}
