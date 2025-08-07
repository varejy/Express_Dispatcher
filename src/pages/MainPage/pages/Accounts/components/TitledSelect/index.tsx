/* eslint-disable react/require-default-props */

import React from "react";
import styled from "styled-components";
import { Select, Column } from "uikit";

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
	error?: boolean;
	options: any[];
}

const TitledSelect = ({
	title,
	value,
	width = "auto",
	onSelect,
	options,
	error = false,
}: Props) => (
	<Column gaps="8px" style={{ width: "100%" }}>
		<StyledLabel>{title}</StyledLabel>
		<Select
			style={{ width }}
			error={error}
			value={value}
			options={options}
			onSelect={(option) => {
				onSelect(option?.value);
			}}
		/>
	</Column>
);

export default TitledSelect;
