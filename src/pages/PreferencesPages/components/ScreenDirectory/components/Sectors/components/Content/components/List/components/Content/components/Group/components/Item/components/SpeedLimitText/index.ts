import styled from "styled-components";
import { calculateNameColor } from "../../utils/coloring";

const SpeedLimitText = styled.div<SpeedLimitText.Props>`
	font-family: "Lato";
	font-style: normal;
	font-weight: 400;
	font-size: 13px;
	line-height: 15px;

	color: ${({ active, selected, modified, valid }) =>
		calculateNameColor({ active, selected, modified, valid })};

	overflow: hidden;

	user-select: none;
`;

declare namespace SpeedLimitText {
	interface Props {
		active: boolean;
		selected: boolean;
		modified: boolean;
		valid: boolean;
	}
}

export default SpeedLimitText;
