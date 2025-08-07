import styled from "styled-components";
import { Column } from "uikit";

const Root = styled(Column)`
	position: relative;

	text-align: center;

	overflow: hidden;

	cursor: pointer;

	&:before {
		content: "";

		position: absolute;

		top: -4px;
		bottom: -4px;
		left: -4px;
		right: -4px;

		border: 5px dashed #d3d4db;
		border-radius: 4px;
	}
`;

export default Root;
