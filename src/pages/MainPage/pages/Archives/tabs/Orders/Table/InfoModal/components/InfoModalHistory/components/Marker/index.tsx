import React, { FC } from "react";
import styled from "styled-components";
import { theme } from "uikit";

interface StyledMarkerProps {
	color: string;
	radius: number;
	marginLeft: number | string;
	marginRight: number | string;
}

const StyledMarker = styled.div<StyledMarkerProps>`
	display: flex;
	justify-content: center;
	align-items: center;

	width: ${({ radius }) => radius}px;
	height: 1rem;

	margin-left: ${({ marginLeft }) =>
		typeof marginLeft === "number" ? `${marginLeft}px` : marginLeft};
	margin-right: ${({ marginRight }) =>
		typeof marginRight === "number" ? `${marginRight}px` : marginRight};

	& > div {
		width: ${({ radius }) => radius}px;
		height: ${({ radius }) => radius}px;

		background-color: ${({ color }) => color};
		border-radius: 50%;
	}
`;

interface Props extends Partial<StyledMarkerProps> {}

const Marker: FC<Props> = ({
	color = theme.colors.primary,
	radius = 4,
	marginLeft = 0,
	marginRight = 5,
}) => (
	<StyledMarker
		color={color}
		radius={radius}
		marginLeft={marginLeft}
		marginRight={marginRight}
	>
		<div />
	</StyledMarker>
);

export default Marker;
