import React from "react";
import { Button, Column, Row, TypographyHeader } from "uikit";
import { Controller } from "react-hook-form";
import { TransportSchema } from "../../..";
import { UseCreateFormReturn } from "../../../../../../../../../../../hooks/useCreateForm";
import TitledInput from "../../../../../../../components/TitledInput";
import FieldsContainer from "../../../../../../../../../../../components/FieldsContainer";
import TitledDatePicker from "../../../../../../../components/TitledDatePicker";

interface Props {
	form: UseCreateFormReturn<TransportSchema>;
	validation: any;
	[key: string]: any;
}

const defaultInsurance = {
	name: "",
	notes: "",
	expirationDate: new Date(),
};

export default function AdditionalData({ form, validation }: Props) {
	// registrationCertificate?: string;
	// 	OSPVInsurance?: {
	// 		series?: string;
	// 		number?: string;
	// 		expirationDate?: Date;
	// 	};
	// 	insurance?: [
	// 		{
	// 			name?: string;
	// 			notes?: string;
	// 			expirationDate?: Date;
	// 		},
	// 	];
	// 	licenseCard?: string;
	// 	radioStation?: string;
	// 	taximeter?: string;

	// --------

	// 	Техпаспорт (текстовое поле) + кнопка «Фото»

	// Страховка ОСЦПВ (серия, номер, срок действия) + кнопка «Фото»

	// Страховка (название + текстовое поле + срок действия) + добавить страховку

	// Лицензионная карточка (текстовое поле) + кнопка «Фото»

	// Радиостанция (текстовое поле)

	// Таксометр (текстовое поле)

	return (
		<Column gaps="23px*" style={{ padding: "26px 13px", height: "100%" }}>
			<Row gaps="8px*" align="end" sizes="9fr 1fr">
				<Controller
					name="additionalData.registrationCertificate"
					control={form.control}
					render={({ field }) => (
						<TitledInput
							title={"Техпаспорт"}
							placeholder="Техпаспорт"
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
			<FieldsContainer label="Страховка ОСЦПВ">
				<Column gaps="8px*">
					<Row gaps="8px*" sizes="100px 1fr 128px 132px" align="end">
						<Controller
							name="additionalData.OSPVInsurance.series"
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
							name="additionalData.OSPVInsurance.number"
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
							name="additionalData.OSPVInsurance.expirationDate"
							control={form.control}
							render={({ field }) => (
								<TitledDatePicker
									title={"Срок действия"}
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
			<Controller
				name="additionalData.insurance"
				control={form.control}
				render={({ field }) => (
					<Column gaps="8px*">
						<Row
							align="center"
							style={{ padding: "0 16px" }}
							justify="space-between"
							sizes={"9fr 1fr"}
						>
							<TypographyHeader.Header variant={"h4"}>
								Страховка
							</TypographyHeader.Header>
							<Button.Button
								text="Добавить"
								onClick={() =>
									field.onChange([
										...field.value,
										defaultInsurance,
									])
								}
							/>
						</Row>
						<Column gaps="12px*">
							{field.value?.map((item, i) => (
								<FieldsContainer key={i} label="Страховка">
									<Column gaps="8px*">
										<Row
											gaps="8px*"
											sizes="1fr 1fr 128px 132px"
											align="end"
										>
											<Controller
												name={`additionalData.insurance.${i}.name`}
												control={form.control}
												render={({ field }) => (
													<TitledInput
														title={"Название"}
														placeholder="Название"
														maxLength={2}
														style={{
															minHeight: "32px",
															flex: "1 0 0",
														}}
														value={field.value}
														onChange={
															field.onChange
														}
													/>
												)}
											/>
											<Controller
												name={`additionalData.insurance.${i}.notes`}
												control={form.control}
												render={({ field }) => (
													<TitledInput
														title={"Текстовое поле"}
														placeholder="Текстовое поле"
														style={{
															minHeight: "32px",
															flex: "1 0 0",
														}}
														value={field.value}
														onChange={
															field.onChange
														}
													/>
												)}
											/>
											<Controller
												name={`additionalData.insurance.${i}.expirationDate`}
												control={form.control}
												render={({ field }) => (
													<TitledDatePicker
														title={"Срок действия"}
														style={{
															minHeight: "32px",
															flex: "1 0 0",
														}}
														value={field.value}
														onChange={
															field.onChange
														}
													/>
												)}
											/>
											<Button.Button
												text="Фото"
												onClick={() => {}}
											/>
										</Row>
									</Column>
								</FieldsContainer>
							))}
						</Column>
					</Column>
				)}
			/>
			<Row gaps="8px*" align="end" sizes="9fr 1fr">
				<Controller
					name="additionalData.licenseCard"
					control={form.control}
					render={({ field }) => (
						<TitledInput
							title={"Лицензионная карточка"}
							placeholder="Лицензионная карточка"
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
			<Row gaps="8px*" sizes="1fr 1fr" align="end">
				<Controller
					name="additionalData.radioStation"
					control={form.control}
					render={({ field }) => (
						<TitledInput
							title={"Радиостанция"}
							placeholder="Радиостанция"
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
					name="additionalData.taximeter"
					control={form.control}
					render={({ field }) => (
						<TitledInput
							title={"Таксометр"}
							placeholder="Таксометр"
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
		</Column>
	);
}
