/* eslint-disable no-shadow */

import React, { Dispatch, memo } from "react";
import { clone } from "lodash";
import Root from "./components/Root";
import Item from "./components/Item";

const List = memo<List.Props>(({ value, items, onChange }) => (
	<Root gaps="1px*" sizes="40px!*">
		{items.map((item) => (
			<Item
				key={item.id}
				selected={value.includes(item.id)}
				label={item.label}
				onChangeSelected={(selected) => {
					const newValue = clone(value);

					if (selected) newValue.push(item.id);
					else newValue.splice(newValue.indexOf(item.id), 1);

					onChange(newValue);
				}}
			/>
		))}
	</Root>
));

declare namespace List {
	interface Item {
		id: string;
		label: string;
	}

	type Value = string[];

	interface Props {
		value: Value;

		items: Item[];

		onChange: Dispatch<Value>;
	}
}

export default List;
