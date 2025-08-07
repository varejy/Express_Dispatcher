import styled from "styled-components";
import { theme } from "uikit";

interface Options {
	colorizeFill?: boolean;
	colorizeStroke?: boolean;
}

const StyledImage = styled.div<Options>`
	display: flex;
	justify-content: center;
	align-items: center;
	width: 168px;
	height: 168px;
	border: 1px solid #eaebec;
	box-sizing: border-box;
	border-radius: 15px;

	${(options) =>
		(options.colorizeFill ?? true) && `fill: ${theme.colors.secondary};`}
	${(options) =>
		(options.colorizeStroke ?? false) &&
		`stroke: ${theme.colors.secondary};`}

	&:hover {
		${(options) =>
			(options.colorizeFill ?? true) && `fill: ${theme.colors.accent};`}
		${(options) =>
			(options.colorizeStroke ?? false) &&
			`stroke: ${theme.colors.accent};`}
				border-color: ${theme.colors.accent};
	}
`;

export default StyledImage;
