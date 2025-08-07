/* eslint-disable react/require-default-props */

import React, { FC } from "react";

interface Props {
	fill?: string;
}

const ClockIcon: FC<Props> = ({ fill }) => (
	<svg
		width="16"
		height="16"
		viewBox="0 0 16 16"
		fill="none"
		xmlns="http://www.w3.org/2000/svg"
	>
		<path
			d="M7.99992 1.33331C4.32392 1.33331 1.33325 4.32398 1.33325 7.99998C1.33325 11.676 4.32392 14.6666 7.99992 14.6666C11.6759 14.6666 14.6666 11.676 14.6666 7.99998C14.6666 4.32398 11.6759 1.33331 7.99992 1.33331ZM10.1953 11.138L7.33325 8.27598V3.99998H8.66659V7.72398L11.1379 10.1953L10.1953 11.138Z"
			fill={fill}
		/>
	</svg>
);

export default ClockIcon;
