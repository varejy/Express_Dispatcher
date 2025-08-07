import styled from "styled-components";
import { Row, theme } from "uikit";

const Root = styled(Row)<Root.Props>`
	height: 32px;

	padding-inline: 10px 8px;

	background: ${theme.colors.primary};

	${({ draggable }) => (draggable ? "cursor: grab;" : "")}

	overflow: hidden;
`;

declare namespace Root {
	interface Props extends Row.Props {
		draggable: boolean;
	}
}

export default Root;
