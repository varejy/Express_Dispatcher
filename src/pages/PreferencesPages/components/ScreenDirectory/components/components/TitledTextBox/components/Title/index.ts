import styled from "styled-components";
import { theme } from "uikit";

const Title = styled.div`
	font-family: "Lato";
	font-style: normal;
	font-weight: 400;
	font-size: 13px;
	line-height: 18px;

	letter-spacing: 0.1em;
	text-transform: uppercase;

	color: ${theme.colors.primary};
`;

export default Title;
