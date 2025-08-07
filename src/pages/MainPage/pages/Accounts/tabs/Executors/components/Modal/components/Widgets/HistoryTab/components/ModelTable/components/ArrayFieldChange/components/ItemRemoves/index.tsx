import React, { FC } from "react";
import { useTranslation } from "react-i18next";
import { theme } from "uikit";

const ItemRemoves: FC<ItemRemove.Props> = ({ fieldName, items }) => {
	const [t] = useTranslation();

	return (
		<div>
			{t("removed", { count: items.length })}{" "}
			<span
				style={{
					color: theme.colors.accent,
				}}
			>
				{fieldName}{" "}
			</span>{" "}
			<b>{items.join(", ")}</b>
		</div>
	);
};

declare namespace ItemRemove {
	interface Props {
		fieldName: string;
		items: string[];
	}
}

export default ItemRemoves;
