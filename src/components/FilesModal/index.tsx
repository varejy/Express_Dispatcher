import React, { FC } from "react";

import styled from "styled-components";
import { Button, Column, Row } from "uikit";
import Modal from "../Modal";

const ModalRoot = styled.div`
	width: 320px;

	padding: 20px;

	border-radius: 5px;

	background-color: white;
`;

const ModalMessage = styled.div`
	text-align: center;

	font-family: "Lato";
	font-style: normal;
	font-weight: 700;
	font-size: 16px;
	line-height: 21px;
`;

const FilesModal: FC<FilesModal.Props> = ({
	label = "Точно ли вы хотите удалить выбранные полигоны?",
	onCancel,
	onConfirm,
}) => (
	<Modal dimmed>
		<ModalRoot>
			<Column gaps="20px" align="center">
				<ModalMessage>{label}</ModalMessage>
				<Row gaps="10px">
					<Button.Button
						variant="secondary"
						text="Отменить"
						onClick={onCancel}
					/>
					<Button.Button text="Подтвердить" onClick={onConfirm} />
				</Row>
			</Column>
		</ModalRoot>
	</Modal>
);

declare namespace FilesModal {
	interface Props {
		label?: string;
		onCancel: () => void;
		onConfirm: () => void;
	}
}

export default FilesModal;
