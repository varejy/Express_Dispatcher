import React, { memo } from "react";
import { Button } from "uikit";
import Root from "./components/Root";
import ColumnCountText from "./components/ColumnCountText";
import ColumnCount from "./components/ColumnCount";

const Header = memo<Header.Props>(({ columnCount, onClear }) => (
	<Root align="center" sizes="auto! 1fr auto!" gaps="5px*">
		<ColumnCountText>Выбранные столбцы: </ColumnCountText>
		<ColumnCount>{columnCount}</ColumnCount>
		<Button.Button
			text="Очистить"
			variant="negative"
			transparent
			hasPaddings={false}
			onClick={onClear}
		/>
	</Root>
));

declare namespace Header {
	interface Props {
		columnCount: number;

		onClear: () => void;
	}
}

export default Header;
