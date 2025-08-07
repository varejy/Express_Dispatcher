import React, { Dispatch, memo, useCallback } from "react";
import { Icon, InputGroup, theme } from "uikit";
import Map from "../../../../../../../../redux/services/Map";
import SearchIconBorders from "../../../../../../../../components/SearchIconBorders";
import SearchTextBox from "../../../../../../../../components/SearchTextBox";
import { statuses } from "./constants";

const InternalSearch = memo<InternalSearch.Props>(({ value, onChange }) => {
	const searchTextBoxOnChange = useCallback(
		(search: string) => {
			onChange?.({
				...value,

				search,
			});
		},
		[onChange, value],
	);

	return (
		<InputGroup.InputGroup sizes="auto 1fr">
			<SearchIconBorders>
				<Icon
					id="search2"
					size={16}
					colors={[theme.colors.disabled_text]}
				/>
			</SearchIconBorders>
			<SearchTextBox
				placeholder="Введите поисковый запрос..."
				value={value.search}
				onChange={searchTextBoxOnChange}
			/>
		</InputGroup.InputGroup>
	);
});

declare namespace InternalSearch {
	interface Value {
		statuses: (typeof statuses)[0]["value"][];
		language: Map.Language;
		search: string;
	}

	interface Props {
		value: Value;

		onChange: Dispatch<Value>;
	}
}

export default InternalSearch;
