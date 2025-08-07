import React, { useState } from "react";
import Header from "../../../../../../../components/Header";
import Root from "../../../../../../../components/Root";
import Content from "./components/Content";
import { useTypedSelector } from "../../../../../../../../../../../redux/store";
import EditModal from "./components/EditModal";

const columns = [
	{ id: "1", label: "checkBox" },
	{ id: "2", label: "Номер" },
	{ id: "3", label: "Название" },
	{ id: "4", label: "Сектора" },
	{ id: "5", label: "Правила" },
];
const defaultColumnsId = columns.map(({ id }) => id);

const DistributionTab = () => {
	const globalLang = useTypedSelector((state) => state.language.current);
	const [showEditModal, setShowEditModal] = useState<boolean>(false);
	const onAdd = () => {
		setShowEditModal(true);
	};

	const onClose = () => {
		setShowEditModal(false);
	};

	return (
		<Root sizes="auto! 1fr" gaps="16px" maxedWidth maxedHeight>
			<Header
				onAdd={onAdd}
				onDelete={() => {}}
				onEdit={() => {}}
				onCopy={() => {}}
				onSearch={() => {}}
				search={false}
			/>
			<Content
				onDelete={() => {}}
				columns={columns}
				defaultColumnsId={defaultColumnsId}
				data={[]}
				selected={[]}
				onChangeSelected={() => {}}
			/>
			{showEditModal && (
				<EditModal
					value={{
						headerTitle: "Распределение",
						createdAt: new Date().toLocaleDateString(),
					}}
					language={globalLang}
					onCancel={onClose}
				/>
			)}
		</Root>
	);
};

declare namespace DistributionTab {
	interface PropsBase {
		props?: object;
	}
	interface CheckBoxesContainerPropsType {
		title: string;
		content: { id: number; textContent: string; time?: string }[];
	}
}

export default DistributionTab;
