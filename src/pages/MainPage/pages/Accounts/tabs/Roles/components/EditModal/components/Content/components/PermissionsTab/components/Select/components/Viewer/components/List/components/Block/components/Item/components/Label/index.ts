import styled from "styled-components";
import { theme } from "uikit";

const Label = styled.div`
	font-family: "Lato";
	font-style: normal;
	font-weight: 400;
	font-size: 14px;
	line-height: 17px;

	color: ${theme.colors.primary};

	user-select: none;
`;

export default Label;
