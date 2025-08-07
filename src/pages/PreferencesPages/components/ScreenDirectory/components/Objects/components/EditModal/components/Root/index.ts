import styled from "styled-components";
import { Column } from "uikit";

const Root = styled(Column)`
	width: 62%;
	height: calc(100% - 250px);

	min-width: 900px;
	min-height: 500px;

	border-radius: 5px;

	background-color: white;

	overflow: hidden;
`;

export default Root;
