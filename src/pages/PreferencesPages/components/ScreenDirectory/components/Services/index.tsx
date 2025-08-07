import { isArray, isNumber } from "lodash";
import React, { useEffect, useMemo, useState } from "react";
import { Column } from "uikit";
import { useTranslation } from "react-i18next";
import DeleteModal from "../../../../../../components/DeleteModal";
import setServices from "../../../../../../redux/actions/Preferences/Services/setServices";
import getCompanies from "../../../../../../redux/services/Company/getCompanies";
import createService from "../../../../../../redux/services/Preferences/Services/createService";
import deleteService from "../../../../../../redux/services/Preferences/Services/deleteService";
import getServices from "../../../../../../redux/services/Preferences/Services/getServices";
import returnServices from "../../../../../../redux/services/Preferences/Services/returnServices";
import updateService from "../../../../../../redux/services/Preferences/Services/updateService";
import {
	useTypedDispatch,
	useTypedSelector,
} from "../../../../../../redux/store";
import Content from "./components/Content";
import Header from "./components/Header";
import ServicesModal from "./components/Modal";
import TableSettings from "../../../../../../components/TableSettings";
import tableColumns, {
	defaultTableColumns,
	defaultVisibleTableColumns,
} from "../../../../../../redux/reducers/TableColumns";

export default function Services() {
	const { t } = useTranslation();
	const dispatch = useTypedDispatch();
	const { services } = useTypedSelector(
		(state) => state.preferencesReducer.services,
	);
	const columns = useTypedSelector(
		(state) => state.tableColumns.visible.services,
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
		dispatch(getServices({ limit: dataLimit }));
		dispatch(getCompanies());
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, []);
	const filteredDataWithActive = filterWithActive
		? services.filter((model) => model.active)
		: services;
	const [data, setData] = useState(filteredDataWithActive);

	useEffect(() => {
		setData(filteredDataWithActive);
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [languageFilter, services, filterWithActive]);

	useEffect(() => {
		const promise: any = dispatch(
			returnServices({
				sortType: "DESC",
				limit: 50,
				taxiServiceIds:
					filter.taxiServices.length && filter.taxiServices[0] !== -1
						? filter.taxiServices
						: filter.allTaxiServices,
			}),
		);

		promise.then((result) => {
			dispatch(setServices(result));
		});
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [filter]);

	return (
		<Column sizes="auto 1fr" maxedWidth maxedHeight>
			<Header
				languageFilter={languageFilter}
				setLanguageFilter={setLanguageFilter}
				filterWithActive={filterWithActive}
				filter={filter}
				setFilter={setFilter}
				onDelete={() => setShowDeleteModal(selected)}
				onEdit={() => setModalStatus(selected[selected.length - 1])}
				notSelected={Boolean(selected.length)}
				setFilterWithActive={setActiveFilter}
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
						defaultTableColumns.services.map((column) => ({
							...column,
							label: t(column.label),
						})),
					[t],
				)}
				defaultValue={defaultVisibleTableColumns.services}
				onChange={(newColumns) => {
					dispatch(
						tableColumns.actions.setVisibleColumns({
							table: "services",
							columns: newColumns as typeof columns,
						}),
					);
				}}
			/>

			{showModal && (
				<ServicesModal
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
								availableForExecutor: values.executor,
								availableForCar: values.transport,
								taxiServiceIds: values.taxiServices,
							};
							const promise: any = dispatch(
								updateService(prepareData),
							);
							promise.then((result) => {
								dispatch(
									setServices(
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
								availableForExecutor: values.executor,
								availableForCar: values.transport,
								taxiServiceIds: values.taxiServices,
							};

							const promise: any = dispatch(
								createService(prepareData),
							);
							promise.then((result) => {
								dispatch(setServices([result, ...data]));
							});
						}
						setModalStatus(false);
					}}
				/>
			)}

			{showDeleteModal && (
				<DeleteModal
					label="Вы точно хотите удалить выбранные услуги ?"
					onCancel={() => setShowDeleteModal(false)}
					onConfirm={() => {
						if (isArray(showDeleteModal)) {
							showDeleteModal.forEach((item) => {
								dispatch(deleteService(item));
							});
						} else {
							dispatch(deleteService(showDeleteModal));
						}
						setSelected([]);
						setShowDeleteModal(false);
					}}
				/>
			)}
		</Column>
	);
}
