import styled from "styled-components";
import { Column, theme } from "uikit";

const Root = styled(Column)`
	overflow: auto;

	${theme.scrollbar}
`;

export default Root;
