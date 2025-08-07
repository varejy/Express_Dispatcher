import { Link } from "react-router-dom";
import styled from "styled-components";
import { theme } from "uikit";

const StyledLink = styled(Link)`
	display: flex;
	flex-direction: column;
	align-items: center;
	font-size: 16px;
	line-height: 19px;
	gap: 5px;
	color: #647079;
	width: 168px;
	height: 195px;
	cursor: pointer;
	text-decoration: none;

	&:hover {
		color: ${theme.colors.accent};
	}
`;

export default StyledLink;
