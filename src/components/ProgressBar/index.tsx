import React, { CSSProperties, FC } from "react";
import Root from "./components/Root";
import Slider from "./components/Slider";

const ProgressBar: FC<ProgressBar.Props> = ({ value = 0, width = "100%" }) => (
	<Root width={width}>
		<Slider size={value} />
	</Root>
);

declare namespace ProgressBar {
	interface Props {
		value?: number;

		width?: CSSProperties["width"];
	}
}

export default ProgressBar;
