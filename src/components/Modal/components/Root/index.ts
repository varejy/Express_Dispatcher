import styled from "styled-components";
import { Flex } from "uikit";

const Root = styled(Flex)<Root.Props>`
	background-color: ${({ dimmed }) =>
		dimmed ? `rgba(0, 0, 0, .5)` : dimmed || "transparent"};
`;

declare namespace Root {
	interface Props {
		dimmed: boolean;
	}
}

export default Root;
