import React, { FC, useState } from "react";
import { useTypedSelector } from "../../../../../redux/store";
import { SettingsTabProps } from "../../../../../components/Settings/tabProps";
import Header from "../components/Header";
import Content from "../components/Content";
import Root from "../components/Root";
import OrdersModal from "./components/OrdersModal";

const Orders: FC<SettingsTabProps> = () => {
	const globalLang = useTypedSelector((state) => state.language.current);
	const [showOrdersModal, setShowOrdersModal] = useState<boolean>(false);
	const onAdd = () => {
		setShowOrdersModal(true);
	};

	const onClose = () => {
		setShowOrdersModal(false);
	};

	return (
		<Root sizes="auto! 1fr" maxedWidth maxedHeight>
			<Header
				onAdd={onAdd}
				onDelete={() => {}}
				onEdit={() => {}}
				onCopy={() => {}}
				onSearch={() => {}}
				search={true}
			/>
			<Content
				onDelete={() => {}}
				data={[]}
				selected={[]}
				onChangeSelected={() => {}}
			/>
			{showOrdersModal && (
				<OrdersModal
					value={{
						headerTitle: "Добавить заказ",
						createdAt: new Date().toLocaleDateString(),
					}}
					language={globalLang}
					onCancel={onClose}
					onSave={() => {}}
				/>
			)}
		</Root>
	);
};

export default Orders;
