import styled from "styled-components";
import { theme } from "uikit";

const Slider = styled.div<Slider.Props>`
	width: ${({ size }) => `${size * 100}%`};
	height: 100%;

	background: ${theme.colors.accent};
`;

declare namespace Slider {
	interface Props {
		size: number;
	}
}

export default Slider;
