import React, { useEffect, useMemo, useState } from "react";
import { Column } from "uikit";
import { isArray, isBoolean } from "lodash";
import { useTranslation } from "react-i18next";
import Header from "./components/Header";
import getExecutors from "../../../../../../redux/services/Accounts/Executors/getExecutors";
import getCompanies from "../../../../../../redux/services/Company/getCompanies";
import {
	useTypedDispatch,
	useTypedSelector,
} from "../../../../../../redux/store";
import Content from "../../components/ExecutorsTable";
import AccountsModal from "./components/Modal";
import DeleteModal from "../../../../../../components/DeleteModal";
import deleteExecutor from "../../../../../../redux/services/Accounts/Executors/deleteExecutor";
import createExecutor from "../../../../../../redux/services/Accounts/Executors/createExecutor";
import updateExecutor from "../../../../../../redux/services/Accounts/Executors/updateExecutor";
import TableSettings from "../../../../../../components/TableSettings";
import tableColumns, {
	defaultTableColumns,
	defaultVisibleTableColumns,
} from "../../../../../../redux/reducers/TableColumns";

const Executors = () => {
	const { t } = useTranslation();
	const dispatch = useTypedDispatch();
	const executors = useTypedSelector(
		(state) => state.accountsReducer.executorsReducer.executors,
	);
	const columns = useTypedSelector(
		(state) => state.tableColumns.visible.executors,
	);
	const [showDeleteModal, setShowDeleteModal] = useState(false);
	// eslint-disable-next-line @typescript-eslint/no-unused-vars
	const [filterWithActive, setActiveFilter] = useState<boolean>(false);
	const [showModal, setModalStatus] = useState(false);
	const [selected, setSelected] = useState<typeof data>([]);
	// eslint-disable-next-line @typescript-eslint/no-unused-vars
	const [languageFilter, setLanguageFilter] = useState("uk");

	// eslint-disable-next-line @typescript-eslint/no-unused-vars
	const [filter, setFilter] = useState({
		companyIds: [-1],
		taxiServices: [],
		allCompanies: [],
		allTaxiServices: [],
	});

	// eslint-disable-next-line @typescript-eslint/no-unused-vars
	const dataLimit = 50;

	useEffect(() => {
		dispatch(getExecutors());
		dispatch(getCompanies());
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, []);

	const filteredDataWithActive = filterWithActive
		? executors.filter((model) => model.active)
		: executors;
	const [data, setData] = useState(filteredDataWithActive);

	useEffect(() => {
		setData(filteredDataWithActive);
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [languageFilter, executors, filterWithActive]);
	console.log(data, "TEST DATA");

	return (
		<Column sizes="auto 1fr" maxedWidth maxedHeight>
			<Header
				onDelete={() => setShowDeleteModal(selected)}
				onEdit={() =>
					setModalStatus(
						data.find(
							(item) => item.id === selected[selected.length - 1],
						),
					)
				}
				notSelected={Boolean(selected.length)}
				handleOpenModal={() => setModalStatus(true)}
			/>

			<Content
				columns={columns}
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
						defaultTableColumns.executors.map((column) => ({
							...column,
							label: t(column.label),
						})),
					[t],
				)}
				defaultValue={defaultVisibleTableColumns.executors}
				onChange={(newColumns) => {
					dispatch(
						tableColumns.actions.setVisibleColumns({
							table: "executors",
							columns: newColumns as typeof columns,
						}),
					);
				}}
			/>

			{showModal && (
				<AccountsModal
					type="modal"
					value={showModal}
					onClose={() => setModalStatus(false)}
					onSubmit={(values) => {
						if (isBoolean(showModal)) {
							dispatch(createExecutor(values));
						} else {
							const { id } = showModal;
							dispatch(updateExecutor(id, values));
						}
						setModalStatus(false);
					}}
				/>
			)}

			{showDeleteModal && (
				<DeleteModal
					label="Вы точно хотите удалить выбранных исполнителей ?"
					onCancel={() => setShowDeleteModal(false)}
					onConfirm={() => {
						if (isArray(showDeleteModal)) {
							showDeleteModal.forEach((item) => {
								dispatch(deleteExecutor(item));
							});
						} else {
							dispatch(deleteExecutor(showDeleteModal));
						}
						setSelected([]);
						setShowDeleteModal(false);
					}}
				/>
			)}
		</Column>
	);
};

export default Executors;
