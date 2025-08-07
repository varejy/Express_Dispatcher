/* eslint-disable no-shadow */

import React, { useCallback, useEffect, useMemo, useState } from "react";

import styled from "styled-components";
import { Button, Column, Row, theme } from "uikit";
import { Controller } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { uniqBy } from "lodash";
import { UseCreateFormReturn } from "../../../../../../../../../../../hooks/useCreateForm";
import { TransportSchema } from "../../..";
import TitledInput from "../../../../../../../components/TitledInput";
import {
	useTypedDispatch,
	useTypedSelector,
} from "../../../../../../../../../../../redux/store";
import TitledSelect from "../../../../../../../components/TitledSelect/index";
import FieldsContainer from "../../../../../../../../../../../components/FieldsContainer";
import Car from "../../../../../../../../../../../services/Car";
import CarModel from "../../../../../../../../../../../services/CarModel";
import getCarModels from "../../../../../../../../../../../redux/services/Preferences/CarsModels/getCarModels";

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
	form: UseCreateFormReturn<TransportSchema>;
	validation: any;
	[key: string]: any;
}
export default function GeneralWidget({ form, validation }: Props) {
	const companies = useTypedSelector(
		(state) => state.ordersPageReducer.companies,
	);
	const [data, setData] = useState<{ [key: string]: any }>({
		companyId: form.getValues().general.companyId,
		taxiService: form.getValues().general.taxiService,
	});

	const selectOptionsWrap = useCallback(
		(item) => ({
			key: item.id,
			value: item.id,
			label: item.label,
		}),
		[],
	);

	const settingsLanguage = useTypedSelector(
		(state) => state.settings.map.mapLanguage,
	);

	const user = useTypedSelector((state) => state.account.user);

	const dispatchersOptions = useMemo(
		() => selectOptionsWrap({ id: user?.id, label: user?.person.name }),
		[user],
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
	const colors = useTypedSelector(
		(state) => state.preferencesReducer.colorReducer.colors,
	);
	const carTypes = useTypedSelector(
		(state) => state.preferencesReducer.carTypes.carTypes,
	);
	const bodyTypes = useTypedSelector(
		(state) => state.preferencesReducer.carsModelsReducer.bodyTypes,
	);

	const brands = useTypedSelector(
		(state) => state.preferencesReducer.carsModelsReducer.brands,
	);
	const classes = useTypedSelector(
		(state) => state.preferencesReducer.classesReducer.classes,
	);

	const colorsOptions = colors.map((color) =>
		selectOptionsWrap({
			id: color.id,
			label: color.name[settingsLanguage],
		}),
	);
	const catTypesOptions = carTypes.map((type) =>
		selectOptionsWrap({ id: type.id, label: type.name[settingsLanguage] }),
	);
	const bodyTypesOptions = bodyTypes.map((type) =>
		selectOptionsWrap({ id: type.id, label: type.name[settingsLanguage] }),
	);
	const preparedBrands = brands.map((type) =>
		selectOptionsWrap({ id: type.id, label: type.name }),
	);
	const [cars, setCars] = useState<CarModel.Model[]>([]);
	const preparedModels = cars.map((item) =>
		selectOptionsWrap({ id: item.id, label: item.name }),
	);
	const [brandsOptions, setBrandsOptions] = useState(preparedBrands);
	const [modelsOptions, setModelsOptions] = useState(preparedModels);
	const classesOptions = classes.map((type) =>
		selectOptionsWrap({ id: type.id, label: type.name[settingsLanguage] }),
	);

	useEffect(() => {
		const brandID = form.getValues().general.brandTransport;

		if (brandID && cars.length === 0) {
			dispatch(
				getCarModels({ brandIds: [brandID] }, (cars) => {
					setCars(cars);
				}),
			);
		}
	}, [form.getValues()]);

	useEffect(() => {
		setBrandsOptions(preparedBrands);
		setModelsOptions(preparedModels);
	}, [brands, cars]);

	const dispatch = useTypedDispatch();
	return (
		<Column gaps="15px*" style={{ padding: "17px 13px", height: "100%" }}>
			<FieldsContainer label="Данные транспорта">
				<Column gaps="15px*">
					<Row sizes={"15fr 15fr 30fr 15fr 15fr 25fr"} gaps="25px*">
						<Controller
							name="callSign"
							control={form.control}
							render={({ field }) => (
								<TitledInput
									title={"Парковый номер"}
									width="100%"
									value={field.value}
									onChange={field.onChange}
								/>
							)}
						/>
						<Controller
							name="general.registrationNumber"
							control={form.control}
							render={({ field }) => (
								<TitledInput
									title={"Гос. Номер"}
									width="100%"
									value={field.value}
									onChange={field.onChange}
								/>
							)}
						/>
						<Controller
							name="general.vehicleIdentificationNumber"
							control={form.control}
							render={({ field }) => (
								<TitledInput
									title={"Номер кузова"}
									width="100%"
									value={field.value}
									onChange={field.onChange}
								/>
							)}
						/>
						<Controller
							name="general.yearOfManufacture"
							control={form.control}
							render={({ field }) => (
								<TitledInput
									justify="left"
									title={"Год выпуска"}
									width="100%"
									value={field.value}
									onChange={field.onChange}
								/>
							)}
						/>
						<Controller
							name="general.numberOfPassengerSeats"
							control={form.control}
							render={({ field }) => (
								<TitledInput
									justify="left"
									title={"Количество мест"}
									width="100%"
									value={field.value}
									onChange={field.onChange}
								/>
							)}
						/>
						<Controller
							name="general.colorId"
							control={form.control}
							render={({ field }) => (
								<TitledSelect
									title="Цвет"
									width="100%"
									options={colorsOptions}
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
					</Row>
					<Row sizes={"20fr 20fr 20fr 20fr 20fr"} gaps="25px*">
						<Controller
							name="general.carType"
							control={form.control}
							render={({ field }) => (
								<TitledSelect
									title="Тип транспорта"
									width="100%"
									options={catTypesOptions}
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
							name="general.bodyType"
							control={form.control}
							render={({ field }) => (
								<TitledSelect
									title="Тип кузова"
									width="100%"
									options={bodyTypesOptions}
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
							name="general.brandTransport"
							control={form.control}
							render={({ field }) => (
								<TitledSelect
									title="Марка транспорта"
									width="100%"
									options={brandsOptions}
									value={field.value}
									onSelect={(value) => {
										field.onChange({
											target: {
												value,
											},
										} as unknown as React.ChangeEvent<Element>);
										dispatch(
											getCarModels(
												{
													brandIds: [value],
												},
												(cars) => {
													setCars(cars);
												},
											),
										);
										form.setValue("general.modelId", 0);
									}}
								/>
							)}
						/>
						<Controller
							name="general.modelId"
							control={form.control}
							render={({ field }) => (
								<TitledSelect
									title="Модель транспорта"
									width="100%"
									options={modelsOptions}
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
							name="general.carClassId"
							control={form.control}
							render={({ field }) => (
								<TitledSelect
									title="Класс транспорта"
									width="100%"
									options={classesOptions}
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
					</Row>
				</Column>
			</FieldsContainer>
			<FieldsContainer label="Рабочие данные">
				<Column gaps="15px*">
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
					<Row gaps="25px*">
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
							name="general.responsibleDispatcher"
							control={form.control}
							render={({ field }) => (
								<TitledSelect
									title={"Ответственный сотрудник"}
									width="100%"
									options={[dispatchersOptions] || []}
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
