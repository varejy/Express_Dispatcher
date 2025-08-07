import React, { Dispatch, memo } from "react";
import Root from "./components/Root";
import SearchBar from "../../../../../../../../../../../../../../../../../../components/SearchBar";
import useObjectEditor from "../../../../../../../../../../../../../../../../../../hooks/useObjectEditor";

const Header = memo<Header.Props>(({ value, onChange }) => {
	const valueEditor = useObjectEditor(value, onChange);

	const searchBarValue = valueEditor.useGetter("search");
	const searchBarOnChange = valueEditor.useSetter("search");

	return (
		<Root gaps="16px">
			<SearchBar
				value={searchBarValue}
				placeholder="Поиск..."
				onChange={searchBarOnChange}
			/>
		</Root>
	);
});

declare namespace Header {
	interface Value {
		search: string;
	}

	interface Props {
		value: Value;

		onChange: Dispatch<Value>;
	}
}

export default Header;
