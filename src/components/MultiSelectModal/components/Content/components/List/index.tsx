import React, { Key } from "react";
import { Option } from "uikit";
import Root from "./components/Root";
import Item from "./components/Item";

// eslint-disable-next-line prettier/prettier
const List = <OptionValue, >({ value, options, onChange }: List.Props<OptionValue>) => (
	<Root align="stretch">
		{options.map((option) => (
			<Item
				key={option.key}
				value={value.includes(option.key)}
				label={option.label}
				onChange={(itemValue) => {
					let newValue: List.Value;

					if (itemValue) newValue = [...value, option.key];
					else newValue = value.filter((key) => key !== option.key);

					onChange(newValue);
				}}
			/>
		))}
	</Root>
);

declare namespace List {
	type Value = Key[];

	interface Props<OptionValue> {
		value: Value;

		options: Option<OptionValue>[];

		onChange: (value: Value) => void;
	}
}

export default List;
