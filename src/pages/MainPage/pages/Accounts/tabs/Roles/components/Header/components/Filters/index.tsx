/* eslint-disable no-shadow */

import React, { Dispatch, memo, useCallback } from "react";
import { Icon, InputGroup, Option, Row, Select, theme } from "uikit";
import Map from "../../../../../../../../../../redux/services/Map";
import SearchIconBorders from "../../../../../../../../../../components/SearchIconBorders";
import SearchTextBox from "../../../../../../../../../../components/SearchTextBox";
import Language from "../../../../../../../../../../services/Language";

const Filters = memo<Filters.Props>(({ value, onChange }) => {
	const selectOnSelect = useCallback(
		(option: Option<Map.Language>) => {
			onChange?.({
				...value,

				language: option.value,
			});
		},
		[onChange, value],
	);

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
		<Row sizes="66px! 270px!" gaps="12px 10px*" align="center">
			<Select<Map.Language>
				options={Language.constants.select.options.shortened}
				value={value.language}
				onSelect={selectOnSelect}
			/>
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
		</Row>
	);
});

declare namespace Filters {
	interface Value {
		language: Map.Language;
		search: string;
	}

	interface Props {
		value: Value;

		onChange: Dispatch<Value>;
	}
}

export default Filters;
