import styled from "styled-components";
import { calculateSubnameColor } from "../../utils/coloring";

const Subname = styled.div<Subname.Props>`
	height: 16px;

	font-family: "Lato";
	font-style: normal;
	font-weight: 400;
	font-size: 13px;
	line-height: 16px;

	color: ${({ active, selected, modified, valid }) =>
		calculateSubnameColor({ active, selected, modified, valid })};

	overflow: hidden;

	user-select: none;
`;

declare namespace Subname {
	interface Props {
		active: boolean;
		selected: boolean;
		modified: boolean;
		valid: boolean;
	}
}

export default Subname;
