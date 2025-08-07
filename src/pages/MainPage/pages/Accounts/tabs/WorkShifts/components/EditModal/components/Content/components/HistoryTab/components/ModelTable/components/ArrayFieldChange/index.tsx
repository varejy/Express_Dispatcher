import React, { FC } from "react";
import { Column } from "uikit";
import { useTranslation } from "react-i18next";
import getArrayChanges from "../../../../../../../../../../../../../../../../utils/getArrayChanges";
import ItemChange from "./components/ItemChange";
import ItemAdds from "./components/ItemAdds";
import ItemRemoves from "./components/ItemRemoves";

const ArrayFieldChange: FC<ArrayFieldChange.Props> = ({
	useChanged = true,

	itemName,

	previous,
	actual,
}) => {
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
					fieldName={t(itemName, { count: 1 })}
					previous={previous[index]}
					actual={actual[index]}
				/>
			))}
			{addedItems.length ? (
				<ItemAdds
					fieldName={t(itemName, {
						count: addedItems.length,
					})}
					items={addedItems}
				/>
			) : undefined}
			{removedItems.length ? (
				<ItemRemoves
					fieldName={t(itemName, {
						count: removedItems.length,
					})}
					items={removedItems}
				/>
			) : undefined}
		</Column>
	);
};
declare namespace ArrayFieldChange {
	interface Props {
		useChanged?: boolean;

		itemName: string;

		previous: string[];
		actual: string[];
	}
}

export default ArrayFieldChange;
