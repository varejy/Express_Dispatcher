import React, { Dispatch, memo, useCallback } from "react";
import Root from "./components/Root";
import SearchBar from "../../../../../SearchBar";
import SelectAll from "./components/SelectAll";

const Header = memo<Header.Props>(({ value, onChange }) => {
	const searchBarOnChange = useCallback(
		(search: string) => {
			onChange({ ...value, search });
		},
		[onChange, value],
	);

	const selectAllOnChange = useCallback(
		(selectAll: boolean) => {
			onChange({ ...value, selectAll });
		},
		[onChange, value],
	);

	return (
		<Root gaps="16px">
			<SearchBar
				value={value.search}
				placeholder="Поиск..."
				onChange={searchBarOnChange}
			/>
			<SelectAll
				value={value.selectAll}
				gap="12px"
				onChange={selectAllOnChange}
			/>
		</Root>
	);
});

declare namespace Header {
	interface Value {
		search: string;

		selectAll: boolean;
	}

	interface Props {
		value: Value;

		onChange: Dispatch<Value>;
	}
}

export default Header;
