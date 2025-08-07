import React from "react";
import { CheckBox, Row } from "uikit";
import Map from "../../../../../../../../../../../../../redux/services/Map";
import EditModalBase from "../../../../../../../../../../../../../components/EditModal";
import Root from "./components/Root";
import Header from "./components/Header";
import Content from "./components/Content";

const EditModal = ({ value, language, onCancel }) => (
	<EditModalBase
		onCancel={onCancel}
		onSave={() => {}}
		footer={
			<Row align="center">
				<CheckBox label="Активный" />
			</Row>
		}
	>
		<Root sizes="auto 1fr 1fr">
			<Header title={value.headerTitle} createdAt={value.createdAt} />
			<Content language={language} />
		</Root>
	</EditModalBase>
);

declare namespace EditModal {
	interface PropsBase {
		value: [];
		language: Map.Language;
		onCancel: () => void;
		onSave: () => void;
	}
}

export default EditModal;
