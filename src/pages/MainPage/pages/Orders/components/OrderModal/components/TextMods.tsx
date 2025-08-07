import styled from "styled-components";
import { theme } from "uikit";

export const StyledLabel = styled.div`
	height: min-content;
	color: ${theme.colors.primary};
	font-weight: 600;
	display: flex;
	justify-content: center;
	align-items: center;
`;

interface BlockProps {
	width: string;
}
export const Block = styled.div<BlockProps>`
	width: ${(props) => props.width};
`;

export const Primary = styled.div`
	color: ${theme.colors.primary};
	font-weight: 600;
	display: flex;
	justify-content: center;
	align-items: center;
`;

export const Gray = styled.div`
	color: ${theme.colors.secondary};
	display: flex;
	justify-content: center;
	align-items: center;
`;

export const Red = styled.div`
	color: ${theme.colors.negative};
	font-weight: 400;
	font-size: 20px;
	line-height: 24px;
`;

export const Green = styled.div`
	color: ${theme.colors.success};
`;
