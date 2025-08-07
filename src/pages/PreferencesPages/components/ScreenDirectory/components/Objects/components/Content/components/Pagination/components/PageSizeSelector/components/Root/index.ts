import styled from "styled-components";
import { Row, theme } from "uikit";

const Root = styled(Row)`
	font-family: "Lato";
	font-style: normal;
	font-weight: 400;
	font-size: 14px;
	line-height: 17px;

	color: ${theme.colors.primary};

	white-space: nowrap;
`;

export default Root;
