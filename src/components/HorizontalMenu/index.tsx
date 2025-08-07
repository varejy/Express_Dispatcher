/* eslint-disable react/require-default-props */
import React from "react";
import styled from "styled-components";
import { Option, theme } from "uikit";

const StyledRoot = styled.div`
	height: 32px;
	display: flex;
	gap: 2px;
	padding: 2px;

	background-color: ${theme.colors.button_secondary};
	border-radius: 5px;
`;

interface StyledOptionProps {
	active: boolean;
}

const StyledOption = styled.button<StyledOptionProps>`
	font-weight: 600;
	font-size: 13px;
	line-height: 20px;

	display: flex;
	align-items: center;

	color: ${theme.colors.primary};
	background: ${({ active }) => (active ? "#ffffff" : "transparent")};
	outline: none;
	border: none;
	border-radius: 3px;
	padding-inline: 10px;
	cursor: pointer;

	${({ active }) =>
		active &&
		`
		box-shadow: 0px 1px 3px rgba(8, 35, 48, 0.1);
		border-radius: 4px;
		color: #03a9f4;
	`}

	&:hover {
		color: #03a9f4;
		box-shadow: 0px 1px 3px rgba(8, 35, 48, 0.1);
	}
`;

interface Props<V extends string = string> {
	value?: V;
	onChange: (value: V) => void;
	options: Option<V>[];
}

const HorizontalMenu = <V extends string = string>({
	value,
	onChange,
	options,
}: Props<V>) => (
	<StyledRoot>
		{options.map((option) => (
			<StyledOption
				key={option.key}
				active={option.key === value}
				onClick={() => onChange(option.key as V)}
			>
				{option.label}
			</StyledOption>
		))}
	</StyledRoot>
);

export default HorizontalMenu;
