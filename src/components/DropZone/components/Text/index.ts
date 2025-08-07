import styled from "styled-components";
import { theme } from "uikit";

const Text = styled.div`
	font-style: normal;
	font-weight: 600;
	font-size: 14px;
	line-height: 20px;
	text-align: center;

	color: ${theme.colors.primary};

	user-select: none;
`;

export default Text;
