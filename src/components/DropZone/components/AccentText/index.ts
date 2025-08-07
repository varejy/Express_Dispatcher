import styled from "styled-components";
import { theme } from "uikit";

const AccentText = styled.div`
	font-style: normal;
	font-weight: 600;
	font-size: 14px;
	line-height: 20px;
	text-align: center;

	color: ${theme.colors.accent};
`;

export default AccentText;
