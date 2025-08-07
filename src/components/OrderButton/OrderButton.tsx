/* eslint-disable react/require-default-props */

import React, { FC } from "react";
import styled from "styled-components";

export const StyledButton = styled.button`
	display: block;
	float: left;
	height: 32px;
	font-family: Lato;
	font-size: 13px;
	font-weight: 600;
	line-height: 18px;
	text-align: center;
	text-align: left;
	border: 1px solid rgba(33, 51, 63, 0.1) !important;

	border: none;
	border-radius: 5px;
	padding: 10px 10px;

	display: flex;
	justify-content: center;
	align-items: center;
	cursor: pointer;

	&.primary {
		color: white;
		background-color: #03a9f4;
	}

	&.secondary {
		padding: 7px 15px;
		color: #21333fb2;
		background-color: #ebebeb;

		&:hover {
			color: #03a9f4;
			background-color: #ebebeb;
		}
	}

	&.active {
		height: 32px;
		padding: 7px 15px;
		color: #fff;
		background-color: #21333f;
	}
`;

type Style = "primary" | "secondary" | "active";

interface Props {
	type?: Style;
	text?: string;
	icon?: boolean;
	disabled?: boolean;
	children?: any;
	onClick?: () => void;
}

export const Button: FC<Props> = ({
	type = "primary",
	text = "",
	icon = false,
	disabled = false,
	children,
	onClick,
}) => (
	<StyledButton
		type="button"
		disabled={disabled}
		className={type}
		onClick={onClick}
	>
		{icon ? children : text}
	</StyledButton>
);
