/* eslint-disable import/prefer-default-export */
/* eslint-disable react/require-default-props */

import React, { FC } from "react";

interface Props {
	fill?: string;
}

export const MinusIcon: FC<Props> = ({ fill = "currentColor" }) => (
	<svg
		width="20"
		height="20"
		viewBox="0 0 20 20"
		fill="none"
		xmlns="http://www.w3.org/2000/svg"
	>
		<path
			d="M4.16669 9.16663H15.8334V10.8333H4.16669V9.16663Z"
			fill={fill}
		/>
	</svg>
);
