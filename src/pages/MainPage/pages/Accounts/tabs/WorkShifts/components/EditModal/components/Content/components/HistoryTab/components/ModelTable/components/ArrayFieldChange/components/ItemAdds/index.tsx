import React, { FC } from "react";
import { useTranslation } from "react-i18next";
import { theme } from "uikit";

const ItemAdds: FC<ItemAdds.Props> = ({ fieldName, items }) => {
	const [t] = useTranslation();

	return (
		<div>
			{t("added", { count: items.length })}{" "}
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

declare namespace ItemAdds {
	interface Props {
		fieldName: string;
		items: string[];
	}
}

export default ItemAdds;
