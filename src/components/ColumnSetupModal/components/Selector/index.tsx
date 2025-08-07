/* eslint-disable no-shadow */

import React, { Dispatch, memo, useCallback, useMemo, useState } from "react";
import Block from "../Block";
import Header from "./components/Header";
import List from "./components/List";

const Selector = memo<Selector.Props>(
	({
		value,

		items,

		onChange,
	}) => {
		const [search, setSearch] = useState("");

		// eslint-disable-next-line react-hooks/exhaustive-deps
		const internalValue = useMemo(() => value, [value.length]);

		const areAllSelected = useMemo(
			() => items.every((item) => internalValue.includes(item.id)),
			[items, internalValue],
		);

		const headerValue = useMemo(
			() => ({ search, selectAll: areAllSelected }),
			[areAllSelected, search],
		);

		const headerOnChange = useCallback(
			(headerValue: Header.Value) => {
				setSearch(headerValue.search);

				if (headerValue.selectAll)
					onChange(
						value.concat(
							items
								.map((item) => item.id)
								.filter((itemId) => !value.includes(itemId)),
						),
					);
				else onChange([]);
			},
			[items, onChange, value],
		);

		const filteredItems = useMemo(
			() =>
				items.filter(
					(item) =>
						!search ||
						item.label
							.toLocaleLowerCase()
							.match(search.toLocaleLowerCase()),
				),
			[items, search],
		);
		return (
			<Block>
				<Header value={headerValue} onChange={headerOnChange} />
				<List value={value} items={filteredItems} onChange={onChange} />
			</Block>
		);
	},
);

declare namespace Selector {
	type Item = List.Item;
	type Value = List.Value;

	interface Props {
		value: Value;

		items: Item[];

		onChange: Dispatch<Value>;
	}
}

export default Selector;
