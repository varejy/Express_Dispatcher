import React, { useState } from "react";
import { CheckBox, Row } from "uikit";
import Map from "../../../../../../../redux/services/Map";
import EditModalBase from "../../../../../../../components/EditModal";
import Root from "../../../components/ModalRoot";
import Header from "./components/Header";
import Content from "./components/Content";

const OrdersModal = ({
	value,
	language,
	onCancel,
}: OrdersModalTypes.PropsBase) => {
	const [tab, setTab] = useState<Header.Tab>("main");

	return (
		<EditModalBase
			onCancel={onCancel}
			onSave={() => {}}
			footer={
				<Row align="center">
					<CheckBox label="Активный" />
				</Row>
			}
		>
			<Root sizes="auto! 1fr">
				<Header
					tab={tab}
					title={value.headerTitle}
					createdAt={value.createdAt}
					onChangeTab={setTab}
				/>
				<Content tab={tab} language={language} onChange={() => {}} />
			</Root>
		</EditModalBase>
	);
};

declare namespace OrdersModalTypes {
	interface PropsBase {
		value: { headerTitle: string; createdAt: string };
		language: Map.Language;

		onCancel: () => void;
		onSave: () => void;
	}
}

export default OrdersModal;
