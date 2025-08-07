/* eslint-disable no-shadow */
/* eslint-disable react/require-default-props */

import React from "react";
import styled from "styled-components";
import { Column, DatePicker, Row } from "uikit";
import useDatePickerLocale from "../../../../../../hooks/useDatePickerLocale";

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
	minDate?: Date;
	maxDate?: Date;
	onChange: (value) => void;
	placeholder?: string;
	titlePosition?: "top" | "left";
	error?: boolean;
	type?: string;
	style?: React.CSSProperties;
}

const TitledDatePicker = ({
	title = "",
	value,
	justify = "center",
	minDate = new Date(),
	onChange,
	error = false,
	style = {},
	titlePosition = "top",
}: Props) => {
	const locale = useDatePickerLocale();

	return titlePosition === "top" ? (
		<Column gaps="8px*">
			<StyledLabel>{title}</StyledLabel>
			<DatePicker
				locale={locale}
				error={error}
				value={value}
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
			<DatePicker
				locale={locale}
				error={error}
				value={value}
				onChange={(value) => {
					onChange(value);
				}}
			/>
		</Row>
	);
};

export default TitledDatePicker;
