import React from "react";
import { Column } from "uikit";
import { useTranslation } from "react-i18next";
import getArrayChanges from "../../../../../../../../../../../../../../../../utils/getArrayChanges";
import ItemChange from "./components/ItemChange";
import ItemAdds from "./components/ItemAdds";
import ItemRemoves from "./components/ItemRemoves";

// eslint-disable-next-line comma-spacing
const ArrayFieldChange = <Item,>({
	useChanged = true,

	fieldName,
	itemName,

	previous,
	actual,
}: ArrayFieldChange.Props<Item>) => {
	const [t] = useTranslation();

	const { changedItemIndexes, addedItems, removedItems } = getArrayChanges(
		previous,
		actual,
		{ useChanged },
	);

	return (
		<Column>
			{changedItemIndexes.map((index) => (
				<ItemChange
					key={`changed-${index}`}
					fieldName={t(fieldName, { count: 1 })}
					previous={itemName(previous[index])}
					actual={itemName(actual[index])}
				/>
			))}
			{addedItems.length ? (
				<ItemAdds
					fieldName={t(fieldName, {
						count: addedItems.length,
					})}
					items={addedItems.map(itemName)}
				/>
			) : undefined}
			{removedItems.length ? (
				<ItemRemoves
					fieldName={t(fieldName, {
						count: removedItems.length,
					})}
					items={removedItems.map(itemName)}
				/>
			) : undefined}
		</Column>
	);
};
declare namespace ArrayFieldChange {
	interface Props<Item> {
		useChanged?: boolean;

		fieldName: string;
		itemName: (item: Item) => string;

		previous: Item[];
		actual: Item[];
	}
}

export default ArrayFieldChange;
