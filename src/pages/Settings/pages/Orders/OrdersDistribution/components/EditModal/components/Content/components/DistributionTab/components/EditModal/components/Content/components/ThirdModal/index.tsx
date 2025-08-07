import React from "react";
import { CheckBox, Column, Row } from "uikit";
import styled from "styled-components";
import EditModalBase from "../../../../../../../../../../../../../../../../../components/EditModal";
import Content from "./components/Content";
import Header from "./components/Header";

const Root = styled(Column)`
	overflow: hidden;
	width: 500px;
	height: 100%;
`;

const ThirdModal = ({ value, onCancel }) => (
	<EditModalBase
		onCancel={onCancel}
		onSave={() => {}}
		footer={
			<Row align="center">
				<CheckBox label="Активный" />
			</Row>
		}
	>
		<Root>
			<Header title={value.headerTitle} createdAt={value.createdAt} />
			<Content />
		</Root>
	</EditModalBase>
);

declare namespace ThirdModal {
	interface PropsBase {
		value: { headerTitle: string; createdAt: string };
		onCancel: () => void;
	}
}

export default ThirdModal;
