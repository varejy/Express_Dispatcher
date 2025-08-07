import React, { useEffect, useState } from "react";
import { Column } from "uikit";
import Header from "./components/Header";
import Content from "./components/Content";
import { useTypedDispatch, useTypedSelector } from "../../../../../../../../redux/store";
import driversDataMocks from "./components/mocks";
import ModalShift from "./components/ModalShift";
import ModalWorkHistory from "./components/ModalWorkHistory";
import { convertDataToArchiveRows } from "../../../../../../../../redux/reducers/Archives/DriverShifts";

const ArchivalShifts = () => {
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

	// Архивные смены
	return (
		<Column sizes="auto! 1fr" maxedWidth maxedHeight>
			{showWorkHistoryModal && (
				<ModalWorkHistory
					language={globalLang}
					onSave={() => ""}
					onCancel={closeWorkHistoryModal}
					value={{
						headerTitle: "История работы водителя 123 - Anton Ivanov",
						notes: "",
						createdAt: "",
					}}
				/>
			)}
			<Header
				onSearch={() => ""}
				openWorkHistoryModal={openWorkHistoryModal}
			/>
			<Content
				data={driversDataMocks}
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
					data={driversDataMocks[0]}
				/>
			)}
		</Column>
	);
};

export default ArchivalShifts;
