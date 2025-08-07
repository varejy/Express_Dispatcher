import { isArray, isNumber } from "lodash";
import React, { useEffect, useMemo, useState } from "react";
import { Column } from "uikit";
import { useTranslation } from "react-i18next";
import DeleteModal from "../../../../../../components/DeleteModal";
import setCarTypes from "../../../../../../redux/actions/Preferences/CarTypes/setCarTypes";
import getCompanies from "../../../../../../redux/services/Company/getCompanies";
import createCarType from "../../../../../../redux/services/Preferences/CarType/createCarType";
import deleteCarType from "../../../../../../redux/services/Preferences/CarType/deleteCarType";
import getCarTypes from "../../../../../../redux/services/Preferences/CarType/getCarTypes";
import returnCarTypes from "../../../../../../redux/services/Preferences/CarType/returnCarTypes";
import updateCarType from "../../../../../../redux/services/Preferences/CarType/updateCarType";
import {
	useTypedDispatch,
	useTypedSelector,
} from "../../../../../../redux/store";
import Content from "./components/Content";
import Header from "./components/Header";
import CarTypesModal from "./components/Modal";
import TableSettings from "../../../../../../components/TableSettings";
import tableColumns, {
	defaultTableColumns,
	defaultVisibleTableColumns,
} from "../../../../../../redux/reducers/TableColumns";

export default function CarTypes() {
	const { t } = useTranslation();
	const dispatch = useTypedDispatch();
	const { carTypes } = useTypedSelector(
		(state) => state.preferencesReducer.carTypes,
	);
	const columns = useTypedSelector(
		(state) => state.tableColumns.visible.vehicleTypes,
	);
	const [showDeleteModal, setShowDeleteModal] = useState(false);
	const [filterWithActive, setActiveFilter] = useState<boolean>(false);
	const [showModal, setModalStatus] = useState(false);
	const [selected, setSelected] = useState<typeof data>([]);
	const [languageFilter, setLanguageFilter] = useState("uk");

	const [filter, setFilter] = useState({
		companyIds: [-1],
		taxiServices: [],
		allCompanies: [],
		allTaxiServices: [],
	});

	const dataLimit = 50;

	useEffect(() => {
		dispatch(getCarTypes({ limit: dataLimit }));
		dispatch(getCompanies());
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, []);
	const filteredDataWithActive = filterWithActive
		? carTypes.filter((model) => model.active)
		: carTypes;
	const [data, setData] = useState(filteredDataWithActive);

	useEffect(() => {
		setData(filteredDataWithActive);
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [languageFilter, carTypes, filterWithActive]);

	useEffect(() => {
		const promise: any = dispatch(
			returnCarTypes({
				sortType: "DESC",
				limit: 50,
				taxiServiceIds:
					filter.taxiServices.length && filter.taxiServices[0] !== -1
						? filter.taxiServices
						: filter.allTaxiServices,
			}),
		);

		promise.then((result) => {
			dispatch(setCarTypes(result));
		});
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [filter]);

	return (
		<Column sizes="auto 1fr" maxedWidth maxedHeight>
			<Header
				languageFilter={languageFilter}
				setLanguageFilter={setLanguageFilter}
				filterWithActive={filterWithActive}
				setFilterWithActive={setActiveFilter}
				onDelete={() => setShowDeleteModal(selected)}
				onEdit={() => setModalStatus(selected[selected.length - 1])}
				notSelected={Boolean(selected.length)}
				filter={filter}
				setFilter={setFilter}
				// filterWithActive={filterWithActive}
				// setFilterWithActive={setFilter}
				handleOpenModal={() => setModalStatus(true)}
			/>

			<Content
				columns={columns}
				onDelete={(id) => setShowDeleteModal(id)}
				onEdit={(value) => setModalStatus(value)}
				languageFilter={languageFilter}
				data={data || []}
				selected={selected}
				onChangeSelected={setSelected}
			/>

			<TableSettings
				value={columns}
				columns={useMemo(
					() =>
						defaultTableColumns.vehicleTypes.map((column) => ({
							...column,
							label: t(column.label),
						})),
					[t],
				)}
				defaultValue={defaultVisibleTableColumns.vehicleTypes}
				onChange={(newColumns) => {
					dispatch(
						tableColumns.actions.setVisibleColumns({
							table: "vehicleTypes",
							columns: newColumns as typeof columns,
						}),
					);
				}}
			/>

			{showModal && (
				<CarTypesModal
					companyIds={
						filter.companyIds[0] === -1
							? filter.allCompanies
							: filter.companyIds
					}
					taxiServices={
						filter.taxiServices.length
							? filter.taxiServices
							: filter.allTaxiServices
					}
					data={
						!isNumber(showModal)
							? showModal
							: data.find((item) => item.id === showModal)
					}
					onCancel={() => setModalStatus(false)}
					onSave={(values) => {
						if (values.id) {
							const prepareData = {
								id: values.id,
								name: values.fields,
								active: values.active,
								taxiServices: values.taxiServices,
								bodyTypes: values.bodyTypes.map((item, i) => ({
									name: {
										en: item,
										ru: item,
										uk: item,
									},
									id: values.baseToBodyTypes[i].id,
									baseTypes: [
										{
											name: values.fields,
											additionalFields: {
												active: values.active,
											},
											taxiServices: values.taxiServices,
										},
									],
								})),
							};
							const promise: any = dispatch(
								updateCarType(prepareData),
							);
							promise.then((result) => {
								dispatch(
									setCarTypes(
										data.map((item) =>
											item.id === result.id
												? result
												: item,
										),
									),
								);
							});
						} else {
							const prepareData = {
								name: values.fields,
								active: values.active,
								taxiServices: values.taxiServices,
								bodyTypes: values.bodyTypes
									.filter((item) => item.length > 0)
									.map((item) => ({
										name: {
											en: item,
											ru: item,
											uk: item,
										},
										baseTypes: [
											{
												name: values.fields,
												additionalFields: {
													active: values.active,
												},
												taxiServices:
													values.taxiServices,
											},
										],
									})),
							};

							const promise: any = dispatch(
								createCarType(prepareData),
							);
							promise.then((result) => {
								dispatch(setCarTypes([result, ...data]));
							});
						}
						setModalStatus(false);
					}}
				/>
			)}

			{showDeleteModal && (
				<DeleteModal
					label="Вы точно хотите удалить выбранные типы ?"
					onCancel={() => setShowDeleteModal(false)}
					onConfirm={() => {
						if (isArray(showDeleteModal)) {
							showDeleteModal.forEach((item) => {
								dispatch(deleteCarType(item));
							});
						} else {
							dispatch(deleteCarType(showDeleteModal));
						}
						setSelected([]);
						setShowDeleteModal(false);
					}}
				/>
			)}
		</Column>
	);
}
