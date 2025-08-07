import { CSSProperties } from "react";
import styled from "styled-components";
import { theme } from "uikit";

const Root = styled.div<Root.Props>`
	width: ${({ width }) => width};
	height: 5px;

	background: ${theme.colors.button_secondary};

	overflow: hidden;
`;

declare namespace Root {
	interface Props {
		width: CSSProperties["width"];
	}
}

export default Root;
