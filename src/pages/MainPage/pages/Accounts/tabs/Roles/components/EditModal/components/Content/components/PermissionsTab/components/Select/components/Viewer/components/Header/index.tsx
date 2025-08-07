import React, { memo } from "react";
import { Button } from "uikit";
import Root from "./components/Root";
import ColumnCountText from "./components/ColumnCountText";
import ColumnCount from "./components/ColumnCount";

const Header = memo<Header.Props>(({ disabled, count, onClear }) => (
	<Root align="center" sizes="auto! 1fr auto!" gaps="5px*">
		<ColumnCountText>Выбранно: </ColumnCountText>
		<ColumnCount>{count}</ColumnCount>
		<Button.Button
			text="Очистить"
			disabled={disabled}
			variant="negative"
			transparent
			hasPaddings={false}
			onClick={onClear}
		/>
	</Root>
));

declare namespace Header {
	interface Props {
		disabled: boolean;
		count: number;

		onClear: () => void;
	}
}

export default Header;
