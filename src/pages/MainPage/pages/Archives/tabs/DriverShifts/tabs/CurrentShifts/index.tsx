import React, { useEffect, useState } from "react";
import { Column } from "uikit";
import Header from "./components/Header";
import Content from "./components/Content";
import {
	useTypedDispatch,
	useTypedSelector,
} from "../../../../../../../../redux/store";
import driversDataMocks from "./components/mocks";
import ModalShift from "./components/ModalShift";
import ModalWorkHistory from "./components/ModalWorkHistory";
import getDriverShifts from "../../../../../../../../redux/services/Archives/ArchivalShifts/getDriverShifts";
import getDriverShiftsLatest from "../../../../../../../../redux/services/Archives/ArchivalShifts/getDriverShiftsLatest";
import getDriverShiftsById from "../../../../../../../../redux/services/Archives/ArchivalShifts/getDriverShiftsById";
import subscribeDriverShifts from "../../../../../../../../redux/services/Archives/ArchivalShifts/subscribeDriverShifts";
import { convertDataToArchiveRows } from "../../../../../../../../redux/reducers/Archives/DriverShifts";

const ArchivalShifts = () => {
	const dispatch = useTypedDispatch();
	const { data, rowsData } = useTypedSelector((state) => state.archiveDriverShifts);

	const globalLang = useTypedSelector((state) => state.language.current);
	const [sort, setSort] = useState<Content.Sort>({});
	const [showShiftModal, setShowShiftModal] = useState<boolean>(false);
	const [showWorkHistoryModal, setShowWorkHistoryModal] =
		useState<boolean>(false);

	const openShiftModal = () => {
		setShowShiftModal(true);
	};

	const closeShiftModal = () => {
		setShowShiftModal(false);
	};

	const openWorkHistoryModal = () => {
		setShowWorkHistoryModal(true);
	};

	const closeWorkHistoryModal = () => {
		setShowWorkHistoryModal(false);
	};

	useEffect(() => {
		dispatch(subscribeDriverShifts());
		// dispatch(getLatestShifts({ executorId: 1 }));
		// dispatch(getLatestShifts({ isLatest: true }));
	}, []);

	// const handle = () => {
	// 	dispatch(getDriverShiftsById({ id: 3 }));
	// };

	// useEffect(() => {
	// 	dispatch(convertDataToArchiveRows());
	// }, [data]);

	const dataForRow = rowsData.length ? rowsData : [];
	// текущие смены
	return (
		<Column sizes="auto! 1fr" maxedWidth maxedHeight>
			{showWorkHistoryModal && (
				<ModalWorkHistory
					language={globalLang}
					onSave={() => ""}
					onCancel={closeWorkHistoryModal}
					value={{
						headerTitle:
							"Текущая смена водителя 123 - Anton Ivanov",
						notes: "",
						createdAt: "",
					}}
				/>
			)}
			{/* <button onClick={handle}>Get driver shift by id 3</button> */}
			<Header
				onSearch={() => ""}
				openWorkHistoryModal={openWorkHistoryModal}
			/>
			<Content
				data={dataForRow}
				language={globalLang}
				loading={false}
				openShiftModal={openShiftModal}
				onChangeSelected={() => ""}
				onChangeSort={() => ""}
				onEdit={() => ""}
				onLoadMore={() => ""}
				selected={[1]}
				sort={sort}
			/>
			{showShiftModal && (
				<ModalShift
					closeShiftModal={closeShiftModal}
					data={data[0]}
				/>
			)}
		</Column>
	);
};

export default ArchivalShifts;
