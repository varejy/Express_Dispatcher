import { isArray, isNumber } from "lodash";
import React, { useEffect, useMemo, useState } from "react";
import { Column } from "uikit";
import { useTranslation } from "react-i18next";
import TableSettings from "../../../../../../components/TableSettings";
import DeleteModal from "../../../../../../components/DeleteModal";
import getCompanies from "../../../../../../redux/services/Company/getCompanies";
import createClass from "../../../../../../redux/services/Preferences/CarClass/createClass";
import deleteClass from "../../../../../../redux/services/Preferences/CarClass/deleteClass";
import getClasses from "../../../../../../redux/services/Preferences/CarClass/getClasses";
import updateClass from "../../../../../../redux/services/Preferences/CarClass/updateClass";
import {
	useTypedDispatch,
	useTypedSelector,
} from "../../../../../../redux/store";
import Content from "./components/Content";
import Header from "./components/Header";
import ClassModal from "./components/Modal";
import tableColumns, {
	defaultVisibleTableColumns,
	defaultTableColumns,
} from "../../../../../../redux/reducers/TableColumns";

export default function CarClasses() {
	const { t } = useTranslation();
	const dispatch = useTypedDispatch();
	const { classes } = useTypedSelector(
		(state) => state.preferencesReducer.classesReducer,
	);
	const columns = useTypedSelector(
		(state) => state.tableColumns.visible.carClasses,
	);

	const [showDeleteModal, setShowDeleteModal] = useState(false);
	const [filterWithActive, setFilterActive] = useState<boolean>(false);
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
		dispatch(getClasses({ limit: dataLimit }));
		dispatch(getCompanies());
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, []);

	const filteredDataWithActive = filterWithActive
		? classes.filter((model) => model.active)
		: classes;
	const [data, setData] = useState(filteredDataWithActive);

	useEffect(() => {
		setData(filteredDataWithActive);
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [languageFilter, classes, filterWithActive]);

	const defaultPropsToGetRequest = {
		sortType: "DESC",
		limit: 50,
		taxiServiceIds:
			filter.taxiServices.length && filter.taxiServices[0] !== -1
				? filter.taxiServices
				: filter.allTaxiServices,
	};

	useEffect(() => {
		dispatch(getClasses(defaultPropsToGetRequest));
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [filter]);

	return (
		<Column sizes="auto 1fr" maxedWidth maxedHeight>
			<Header
				languageFilter={languageFilter}
				setLanguageFilter={setLanguageFilter}
				filterWithActive={filterWithActive}
				onDelete={() => setShowDeleteModal(selected)}
				onEdit={() => setModalStatus(selected[selected.length - 1])}
				notSelected={Boolean(selected.length)}
				filter={filter}
				setFilter={setFilter}
				setFilterWithActive={setFilterActive}
				handleOpenModal={() => setModalStatus(true)}
			/>

			<Content
				columns={columns}
				languageFilter={languageFilter}
				onDelete={(id) => setShowDeleteModal(id)}
				onEdit={(value) => setModalStatus(value)}
				data={data || []}
				selected={selected}
				onChangeSelected={setSelected}
			/>

			<TableSettings
				value={columns}
				columns={useMemo(
					() =>
						defaultTableColumns.carClasses.map((column) => ({
							...column,
							label: t(column.label),
						})),
					[t],
				)}
				defaultValue={defaultVisibleTableColumns.carClasses}
				onChange={(newColumns) => {
					dispatch(
						tableColumns.actions.setVisibleColumns({
							table: "carClasses",
							columns: newColumns as typeof columns,
						}),
					);
				}}
			/>

			{showModal && (
				<ClassModal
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
								taxiServices: values.taxiServices,
								active: values.active,
								default: values.default,
							};

							const promise: any = dispatch(
								updateClass(prepareData),
							);
							promise.then(() =>
								dispatch(getClasses(defaultPropsToGetRequest)),
							);
						} else {
							const prepareData = {
								name: values.fields,
								taxiServices: values.taxiServices,
								active: values.active,
								default: values.default,
							};

							const promise: any = dispatch(
								createClass(prepareData),
							);
							promise.then(() =>
								dispatch(getClasses(defaultPropsToGetRequest)),
							);
						}
						setModalStatus(false);
					}}
				/>
			)}

			{showDeleteModal && (
				<DeleteModal
					label="Вы точно хотите удалить выбранные классы?"
					onCancel={() => setShowDeleteModal(false)}
					onConfirm={() => {
						if (isArray(showDeleteModal)) {
							showDeleteModal.forEach((item) => {
								dispatch(deleteClass(item));
							});
						} else {
							dispatch(deleteClass(showDeleteModal));
						}
						setSelected([]);
						setShowDeleteModal(false);
					}}
				/>
			)}
		</Column>
	);
}
