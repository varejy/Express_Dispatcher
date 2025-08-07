import React, { FC, useState } from "react";
import { useTypedSelector } from "../../../../../redux/store";
import { SettingsTabProps } from "../../../../../components/Settings/tabProps";
import Header from "../components/Header";
import Content from "../components/Content";
import Root from "../components/Root";
import EditModal from "./components/EditModal";

const OrdersDistribution: FC<SettingsTabProps> = () => {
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
				search={true}
			/>
			<Content
				data={[]}
				selected={[]}
				onChangeSelected={() => {}}
				onDelete={() => {}}
			/>
			{showEditModal && (
				<EditModal
					value={{
						headerTitle: "Распределение заказа",
						createdAt: new Date().toLocaleDateString(),
					}}
					language={globalLang}
					onCancel={onClose}
				/>
			)}
		</Root>
	);
};

export default OrdersDistribution;
