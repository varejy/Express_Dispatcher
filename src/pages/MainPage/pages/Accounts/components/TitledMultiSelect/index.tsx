/* eslint-disable react/require-default-props */

import React from "react";
import styled from "styled-components";
import { Column, MultiSelect } from "uikit";

const StyledLabel = styled.div`
	font-weight: 400;
	font-size: 13px;
	line-height: 16px;
	color: #21333f;
`;

interface Props {
	title?: string;
	value: any;
	width?: string;
	onSelect: (value) => void;
	onUnselect: (value) => void;
	error?: boolean;
	options: any[];
}

const TitledMultiSelect = ({
	title,
	value,
	width = "auto",
	onSelect,
	onUnselect,
	options,
	error = false,
}: Props) => (
	<Column gaps="8px" style={{ width: "100%" }}>
		<StyledLabel>{title}</StyledLabel>
		<MultiSelect
			style={{ width }}
			error={error}
			value={value}
			options={options}
			onUnselect={(option) => onUnselect(option?.value)}
			onSelect={(option) => {
				onSelect(option?.value);
			}}
		/>
	</Column>
);

export default TitledMultiSelect;
