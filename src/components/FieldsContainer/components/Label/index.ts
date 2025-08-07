import styled from "styled-components";
import { theme } from "uikit";

const Label = styled.div`
	position: absolute;

	top: -9px;

	padding: 0px 5px;

	background: #ffffff;

	font-family: "Lato";
	font-style: normal;
	font-weight: 800;
	font-size: 12px;
	line-height: 18px;

	color: ${theme.colors.primary};
`;

export default Label;
