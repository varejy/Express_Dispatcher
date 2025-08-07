/* eslint-disable no-shadow */
/* eslint-disable react/require-default-props */

import React from "react";
import styled from "styled-components";
import { Column, Row, TextBox } from "uikit";

const StyledLabel = styled.div`
	font-weight: 400;
	font-size: 13px;
	line-height: 16px;
	color: #21333f;
	white-space: nowrap;
	min-width: auto;
`;

interface Props {
	title?: string;
	width?: string;
	justify?: string;
	value: any;
	minLength?: number;
	maxLength?: number;
	onChange: (value) => void;
	placeholder?: string;
	titlePosition?: "top" | "left";
	error?: boolean;
	type?: string;
	style?: React.CSSProperties;
}

const TitledInput = ({
	title = "",
	value,
	justify = "center",
	width = "100%",
	onChange,
	placeholder = "",
	error = false,
	minLength = 1,
	maxLength = 100,
	style = {},
	titlePosition = "top",
	type = "text",
}: Props) =>
	titlePosition === "top" ? (
		<Column gaps="8px*">
			<StyledLabel>{title}</StyledLabel>
			<TextBox.TextBox
				style={{ width, ...style }}
				error={error}
				value={value}
				minLength={type === "number" ? minLength : undefined}
				maxLength={type === "number" ? maxLength : undefined}
				type={type}
				placeholder={placeholder}
				onChange={(value) => {
					onChange(value);
				}}
			/>
		</Column>
	) : (
		<Row
			gaps="8px*"
			justify={justify}
			align="center"
			style={{ width: "auto", ...style }}
		>
			<StyledLabel>{title}</StyledLabel>
			<TextBox.TextBox
				style={{ width }}
				error={error}
				value={value}
				type={type}
				placeholder={placeholder}
				onChange={(value) => {
					onChange(value);
				}}
			/>
		</Row>
	);

export default TitledInput;
