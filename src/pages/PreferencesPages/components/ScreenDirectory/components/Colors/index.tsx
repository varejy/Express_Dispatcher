import { isArray, isNumber } from "lodash";
import React, { useEffect, useMemo, useState } from "react";
import { Column } from "uikit";
import { useTranslation } from "react-i18next";
import DeleteModal from "../../../../../../components/DeleteModal";
import setColors from "../../../../../../redux/actions/Preferences/Colors/setColors";
import getCompanies from "../../../../../../redux/services/Company/getCompanies";
import createColor from "../../../../../../redux/services/Preferences/Colors/createColor";
import deleteColor from "../../../../../../redux/services/Preferences/Colors/deleteColor";
import getColors from "../../../../../../redux/services/Preferences/Colors/getColors";
import returnColors from "../../../../../../redux/services/Preferences/Colors/returnColors";
import updateColor from "../../../../../../redux/services/Preferences/Colors/updateColor";
import {
	useTypedDispatch,
	useTypedSelector,
} from "../../../../../../redux/store";
import Content from "./components/Content";
import Header from "./components/Header";
import ColorsModal from "./components/Modal";
import tableColumns, {
	defaultTableColumns,
	defaultVisibleTableColumns,
} from "../../../../../../redux/reducers/TableColumns";
import TableSettings from "../../../../../../components/TableSettings";

export default function Colors() {
	const { t } = useTranslation();
	const dispatch = useTypedDispatch();
	const { colors } = useTypedSelector(
		(state) => state.preferencesReducer.colorReducer,
	);
	const columns = useTypedSelector(
		(state) => state.tableColumns.visible.colors,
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
		dispatch(getColors({ limit: dataLimit }));
		dispatch(getCompanies());
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, []);
	const filteredDataWithActive = filterWithActive
		? colors.filter((model) => model.active)
		: colors;
	const [data, setData] = useState(filteredDataWithActive);

	useEffect(() => {
		setData(filteredDataWithActive);
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [languageFilter, colors, filterWithActive]);

	useEffect(() => {
		const promise: any = dispatch(
			returnColors({
				sortType: "DESC",
				limit: 50,
				taxiServiceIds:
					filter.taxiServices.length && filter.taxiServices[0] !== -1
						? filter.taxiServices
						: filter.allTaxiServices,
			}),
		);

		promise.then((result) => {
			dispatch(setColors(result));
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
						defaultTableColumns.colors.map((column) => ({
							...column,
							label: t(column.label),
						})),
					[t],
				)}
				defaultValue={defaultVisibleTableColumns.colors}
				onChange={(newColumns) => {
					dispatch(
						tableColumns.actions.setVisibleColumns({
							table: "colors",
							columns: newColumns as typeof columns,
						}),
					);
				}}
			/>

			{showModal && (
				<ColorsModal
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
								value: values.isUseColor
									? parseInt(values.color.substring(1), 16)
									: 0,
								taxiServiceIds: values.taxiServices,
							};
							const promise: any = dispatch(
								updateColor(prepareData),
							);
							promise.then((result) => {
								dispatch(
									setColors(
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
								value: values.isUseColor
									? parseInt(values.color.substring(1), 16)
									: 0,
								taxiServiceIds: values.taxiServices,
							};
							const promise: any = dispatch(
								createColor(prepareData),
							);
							promise.then((result) => {
								dispatch(setColors([result, ...data]));
							});
						}
						setModalStatus(false);
					}}
				/>
			)}

			{showDeleteModal && (
				<DeleteModal
					label="Вы точно хотите удалить выбранные цвета ?"
					onCancel={() => setShowDeleteModal(false)}
					onConfirm={() => {
						if (isArray(showDeleteModal)) {
							showDeleteModal.forEach((item) => {
								dispatch(deleteColor(item));
							});
						} else {
							dispatch(deleteColor(showDeleteModal));
						}
						setSelected([]);
						setShowDeleteModal(false);
					}}
				/>
			)}
		</Column>
	);
}
