import React, { Dispatch, FC } from "react";

import styled from "styled-components";
import { Row, CheckBoxWithContent, Button, theme } from "uikit";

const Root = styled(Row)`
	padding: 8px 16px;

	background: ${theme.colors.white};

	box-shadow: 0px -2px 5px rgba(0, 0, 0, 0.05);
`;

const CheckBox = styled(CheckBoxWithContent)`
	margin: 10px 0;
`;

const CheckBoxContent = styled.div`
	font-family: "Lato";
	font-style: normal;
	font-weight: 400;
	font-size: 13px;
	line-height: 14px;
`;

export interface Props {
	active?: boolean;
	hasChanges: boolean;

	onChangeActive: Dispatch<boolean>;

	onCancel: () => void;
	onSave: () => void;
}

export const Footer: FC<Props> = ({
	active,
	hasChanges,

	onChangeActive,

	onCancel,
	onSave,
}) => (
	<Root
		align="center"
		justify={typeof active === "boolean" ? "space-between" : "right"}
	>
		{typeof active === "boolean" ? (
			<CheckBox gap="10px" value={active} onChange={onChangeActive}>
				<CheckBoxContent>Активный</CheckBoxContent>
			</CheckBox>
		) : null}
		{hasChanges ? (
			<Row gaps="16px">
				<Button.Button
					style={{ padding: "9px 25px" }}
					variant="secondary"
					text="Отменить"
					onClick={onCancel}
				/>
				<Button.Button
					style={{ padding: "9px 25px" }}
					text="Сохранить"
					onClick={onSave}
				/>
			</Row>
		) : null}
	</Root>
);
