import React, { useEffect, useMemo, useState } from "react";
import { Column } from "uikit";
import { isArray, isBoolean, update } from "lodash";
import { useTranslation } from "react-i18next";
import Header from "./components/Header";
import getTransports from "../../../../../../redux/services/Accounts/Transports/getTransports";
import getCompanies from "../../../../../../redux/services/Company/getCompanies";
import {
	useTypedDispatch,
	useTypedSelector,
} from "../../../../../../redux/store";
import returnTransports from "../../../../../../redux/services/Accounts/Transports/returnTransports";
import setTransports from "../../../../../../redux/actions/Accounts/Transports/setTransports";
import Content from "../../components/TransportTable";
import TransportModal from "./components/Modal";
import DeleteModal from "../../../../../../components/DeleteModal";
import deleteTransport from "../../../../../../redux/services/Accounts/Transports/deleteTransport";
import createTransport from "../../../../../../redux/services/Accounts/Transports/createTransport";
import updateTransport from "../../../../../../redux/services/Accounts/Transports/updateTransport";
import TableSettings from "../../../../../../components/TableSettings";
import tableColumns, {
	defaultTableColumns,
	defaultVisibleTableColumns,
} from "../../../../../../redux/reducers/TableColumns";
import getCarBrands from "../../../../../../redux/services/Preferences/CarsModels/getCarBrands";

const Transport = () => {
	const { t } = useTranslation();
	const dispatch = useTypedDispatch();
	const { transports } = useTypedSelector(
		(state: { accountsReducer: { transportsReducer: any; }; }) => state.accountsReducer.transportsReducer,
	);
	const columns = useTypedSelector(
		(state: { tableColumns: { visible: { vehicles: any; }; }; }) => state.tableColumns.visible.vehicles,
	);
	// eslint-disable-next-line @typescript-eslint/no-unused-vars
	const [showDeleteModal, setShowDeleteModal] = useState(false);
	// eslint-disable-next-line @typescript-eslint/no-unused-vars
	const [filterWithActive, setActiveFilter] = useState<boolean>(false);
	// eslint-disable-next-line @typescript-eslint/no-unused-vars
	const [showModal, setModalStatus] = useState(false);
	const [selected, setSelected] = useState<typeof data>([]);
	// eslint-disable-next-line @typescript-eslint/no-unused-vars
	const [languageFilter, setLanguageFilter] = useState("ru");

	// eslint-disable-next-line @typescript-eslint/no-unused-vars
	const [filter, setFilter] = useState({
		companyIds: [-1],
		taxiServices: [],
		allCompanies: [],
		allTaxiServices: [],
	});

	const dataLimit = 50;

	useEffect(() => {
		dispatch(getTransports({ limit: dataLimit }));
		dispatch(getCompanies());
		dispatch(getCarBrands());
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, []);
	const filteredDataWithActive = filterWithActive
		? transports.filter((model: { active: any; }) => model.active)
		: transports;
	const [data, setData] = useState(filteredDataWithActive);

	useEffect(() => {
		setData(filteredDataWithActive);
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [languageFilter, transports, filterWithActive]);

	useEffect(() => {
		const promise: any = dispatch(
			returnTransports({
				sortType: "DESC",
				limit: 50,
				taxiServiceIds:
					filter.taxiServices.length && filter.taxiServices[0] !== -1
						? filter.taxiServices
						: filter.allTaxiServices,
			}),
		);

		promise.then((result: any) => {
			dispatch(setTransports(result));
		});
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [filter]);

	return (
		<Column sizes="auto 1fr" maxedWidth maxedHeight>
			<Header
				onDelete={() => setShowDeleteModal(selected)}
				onEdit={() =>
					setModalStatus(
						data.find(
							(item: { id: any; }) => item.id === selected[selected.length - 1],
						),
					)
				}
				notSelected={Boolean(selected.length)}
				handleOpenModal={() => setModalStatus(true)}
			/>

			<Content
				columns={columns}
				onEdit={(value: any) => setModalStatus(value)}
				languageFilter={languageFilter}
				data={data || []}
				selected={selected}
				onChangeSelected={setSelected}
			/>

			<TableSettings
				value={columns}
				columns={useMemo(
					() =>
						defaultTableColumns.vehicles.map((column) => ({
							...column,
							label: t(column.label),
						})),
					[t],
				)}
				defaultValue={defaultVisibleTableColumns.vehicles}
				onChange={(newColumns: any) => {
					dispatch(
						tableColumns.actions.setVisibleColumns({
							table: "vehicles",
							columns: newColumns as typeof columns,
						}),
					);
				}}
			/>

			{showModal && (
				<TransportModal
					type="modal"
					value={showModal}
					onClose={() => setModalStatus(false)}
					onSubmit={(values) => {
						if (isBoolean(showModal)) {
							dispatch(createTransport(values));
						} else {
							const { id } = showModal;
							dispatch(updateTransport(id, values));
						}
						setModalStatus(false);
					}}
				/>
			)}

			{showDeleteModal && (
				<DeleteModal
					label="Вы точно хотите удалить выбранные автомобили ?"
					onCancel={() => setShowDeleteModal(false)}
					onConfirm={() => {
						if (isArray(showDeleteModal)) {
							showDeleteModal.forEach((item: any) => {
								dispatch(deleteTransport(item));
							});
						} else {
							dispatch(deleteTransport(showDeleteModal));
						}
						setSelected([]);
						setShowDeleteModal(false);
					}}
				/>
			)}
		</Column>
	);
};

export default Transport;
