import React, { Dispatch, useMemo, useState } from "react";
import { Icon, InputGroup, Option, theme } from "uikit";
import Root from "./components/Root";
import SearchIconBorders from "../../../SearchIconBorders";
import SearchTextBox from "../../../SearchTextBox";
import Chips from "./components/Chips";
import List from "./components/List";

// eslint-disable-next-line prettier/prettier
const Content = <OptionValue, >({ value, options, onChange }: Content.Props<OptionValue>) => {
	const [search, setSearch] = useState("");

	const filteredOptions = useMemo(
		() =>
			options.filter((option) =>
				option.label
					.toLocaleLowerCase()
					.match(search.toLocaleLowerCase()),
			),
		[options, search],
	);

	return (
		<Root align="stretch" sizes="auto!*2 1fr" gaps="15px*">
			<InputGroup.InputGroup sizes="auto 1fr">
				<SearchIconBorders>
					<Icon
						id="search2"
						size={16}
						colors={[theme.colors.disabled_text]}
					/>
				</SearchIconBorders>
				<SearchTextBox
					placeholder="Введите текст..."
					value={search}
					onChange={setSearch}
				/>
			</InputGroup.InputGroup>
			<Chips value={value} options={options} onChange={onChange} />
			<List value={value} options={filteredOptions} onChange={onChange} />
		</Root>
	);
};

declare namespace Content {
	type Value = Chips.Value;

	interface Props<OptionValue> {
		value: Value;

		options: Option<OptionValue>[];

		onChange: Dispatch<Value>;
	}
}

export default Content;
