import React, { memo } from "react";
import Root from "./components/Root";
import Title from "./components/Title";
import InformationContainer from "./components/InformationContainer";

const Header = memo<Header.Props>(({ isNew }) => (
	<Root sizes="auto!*">
		<InformationContainer
			align="center"
			justify="space-between"
			gaps="10px"
		>
			<Title>
				{isNew
					? "Новый график работы"
					: "Редактирование графика работы"}
			</Title>
		</InformationContainer>
	</Root>
));

declare namespace Header {
	interface Props {
		isNew: boolean;
	}
}

export default Header;
